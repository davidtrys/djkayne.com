/**
 * Architecture-sheet behaviour: select a component to read its note, and step
 * or play the numbered flow. Orange marks whatever is live; nothing else moves.
 */
interface Step { caption: string; nodes: string[]; edges: number[] }

const STEP_MS = 1700;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setup(fig: HTMLElement) {
  if (fig.dataset.ready) return;
  fig.dataset.ready = 'true';

  const id = fig.dataset.diagram!;
  const steps: Step[] = JSON.parse(fig.dataset.steps || '[]');
  const nodes = [...fig.querySelectorAll<HTMLButtonElement>('[data-node]')];
  const wires = [...fig.querySelectorAll<SVGPathElement>('[data-edge]')];
  const discs = [...fig.querySelectorAll<HTMLElement>('[data-disc]')];
  const notes = document.querySelector<HTMLElement>(`[data-notes-for="${id}"]`);
  const noteTitle = notes?.querySelector<HTMLElement>('[data-note-title]');
  const noteBody = notes?.querySelector<HTMLElement>('[data-note-body]');
  // Only flow the visitor asked for is announced; autoplay updates the note silently.
  const live = notes?.querySelector<HTMLElement>('[data-note-live]');
  const announce = (on: boolean) => live?.setAttribute('aria-live', on ? 'polite' : 'off');
  const stepBtns = [...document.querySelectorAll<HTMLButtonElement>(`[data-step-for="${id}"]`)];
  const playBtn = document.querySelector<HTMLButtonElement>(`[data-play-for="${id}"]`);
  const playLabel = playBtn?.querySelector<HTMLElement>('[data-play-label]');

  let timer: number | undefined;
  let current = -1;

  // --- selection -------------------------------------------------------
  function select(btn: HTMLButtonElement | null) {
    if (btn) announce(true);
    if (noteBody) noteBody.dataset.mode = btn ? 'node' : '';
    nodes.forEach((n) => n.setAttribute('aria-pressed', String(n === btn)));
    if (!noteTitle || !noteBody) return;
    if (btn) {
      noteTitle.hidden = false;
      noteTitle.textContent = btn.dataset.title ?? '';
      noteBody.textContent = btn.dataset.note ?? '';
    } else {
      noteTitle.hidden = true;
      noteBody.textContent = noteBody.dataset.hint ?? '';
    }
  }

  nodes.forEach((btn) => {
    btn.addEventListener('click', () => {
      const wasPressed = btn.getAttribute('aria-pressed') === 'true';
      if (timer !== undefined) stop();
      clearLive();
      select(wasPressed ? null : btn);
    });
  });

  fig.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') select(null);
  });

  // --- flow ----------------------------------------------------------
  function clearLive() {
    nodes.forEach((n) => n.classList.remove('is-live'));
    discs.forEach((d) => d.classList.remove('is-live'));
    wires.forEach((w) => {
      w.classList.remove('is-live');
      w.setAttribute('marker-end', w.dataset.m!);
      if (w.dataset.both) w.setAttribute('marker-start', w.dataset.m!);
    });
    stepBtns.forEach((b) => b.removeAttribute('aria-current'));
    current = -1;
    if (noteBody?.dataset.mode === 'step') {
      noteBody.dataset.mode = '';
      if (!nodes.some((n) => n.getAttribute('aria-pressed') === 'true')) select(null);
    }
  }

  function noteStep(i: number) {
    if (!noteTitle || !noteBody) return;
    nodes.forEach((n) => n.setAttribute('aria-pressed', 'false'));
    noteTitle.hidden = false;
    noteTitle.textContent = `Step ${i + 1} of ${steps.length}`;
    noteBody.textContent = steps[i].caption;
    noteBody.dataset.mode = 'step';
  }

  function show(i: number) {
    clearLive();
    const s = steps[i];
    if (!s) return;
    current = i;
    s.nodes.forEach((nid) => fig.querySelector(`[data-node="${nid}"]`)?.classList.add('is-live'));
    s.edges.forEach((ei) => {
      const w = wires[ei];
      if (!w) return;
      w.classList.add('is-live');
      w.setAttribute('marker-end', w.dataset.ml!);
      if (w.dataset.both) w.setAttribute('marker-start', w.dataset.ml!);
    });
    discs.forEach((d) => d.classList.toggle('is-live', Number(d.dataset.disc) === i + 1));
    stepBtns[i]?.setAttribute('aria-current', 'step');
    noteStep(i);
    fig.dispatchEvent(new CustomEvent('diagram:step', { detail: { id, index: i } }));
  }

  function stop(finished = false) {
    window.clearTimeout(timer);
    timer = undefined;
    if (playBtn) {
      playBtn.dataset.state = finished ? 'done' : '';
      playBtn.setAttribute('aria-pressed', 'false');
    }
    if (playLabel) playLabel.textContent = finished ? 'Replay the flow' : 'Play the flow';
  }

  function play(auto = false) {
    stop();
    select(null);
    announce(!auto);
    if (playBtn) playBtn.setAttribute('aria-pressed', 'true');
    if (playLabel) playLabel.textContent = 'Stop';
    let i = 0;
    const tick = () => {
      if (i < steps.length) {
        show(i++);
        timer = window.setTimeout(tick, STEP_MS);
      } else {
        clearLive();
        fig.dispatchEvent(new CustomEvent('diagram:done', { detail: { id } }));
        stop(true);
      }
    };
    tick();
  }

  playBtn?.addEventListener('click', () => {
    if (timer !== undefined) {
      stop();
      clearLive();
    } else play();
  });

  stepBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const i = Number(b.dataset.step);
      stop();
      announce(true);
      if (current === i) clearLive();
      else show(i);
    });
  });

  // Other components (the ATLAS chat) can drive the flow.
  fig.addEventListener('diagram:show', (e) => {
    const { index, silent } = (e as CustomEvent<{ index: number; silent?: boolean }>).detail;
    announce(!silent);
    stop();
    show(index);
  });
  fig.addEventListener('diagram:clear', () => {
    stop();
    clearLive();
  });

  // Play once when the drawing is first seen, unless motion is reduced.
  if (fig.dataset.autoplay && steps.length && !reduceMotion() && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          io.disconnect();
          window.setTimeout(() => play(true), 600);
        }
      },
      { threshold: 0.55 },
    );
    io.observe(fig);
  }

  // Sub-labels at mid widths: try them on and keep them only if no box overflows.
  // Runs on resize and once the webfont lands, since both change what fits.
  let raf = 0;
  let lastWidth: number | undefined;
  const fitSubs = () => {
    raf = 0;
    if (fig.closest('[hidden]')) return;
    const width = lastWidth ?? fig.clientWidth;
    lastWidth = undefined;
    if (width <= 0) return;
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    if (width <= 35 * rootPx || width > 47 * rootPx) {
      fig.classList.remove('dg--subs-fit');
      return;
    }
    fig.classList.add('dg--subs-fit');
    const overflows = nodes.some((n) => n.scrollHeight > n.clientHeight + 1 || n.scrollWidth > n.clientWidth + 1);
    if (overflows) fig.classList.remove('dg--subs-fit');
  };
  const scheduleFit = (width?: number) => {
    if (width !== undefined) lastWidth = width;
    if (fig.closest('[hidden]') || (width !== undefined && width <= 0)) {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      return;
    }
    if (!raf) raf = window.requestAnimationFrame(fitSubs);
  };
  if ('ResizeObserver' in window) {
    new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry) scheduleFit(entry.contentRect.width);
    }).observe(fig);
  }
  document.fonts?.ready.then(() => scheduleFit());
}

export function initDiagrams() {
  document.querySelectorAll<HTMLElement>('[data-diagram]').forEach(setup);
}
