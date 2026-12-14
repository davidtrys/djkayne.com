(() => {
  try {
    const t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') {
      document.documentElement.dataset.theme = t;
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
        m.setAttribute('content', t === 'dark' ? '#0e131a' : '#f2f4f7');
      });
    }
  } catch {}
})();
