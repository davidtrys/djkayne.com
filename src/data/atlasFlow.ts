// Scripted examples only. The portfolio has no connection to Discord or ATLAS.
export const nodes = {
  input: {
    label: 'Discord message', icon: 'message-square',
    note: 'Discord sends Python the message, its author and the channel. These examples use fictional messages.',
  },
  gate: {
    label: 'Python gateway', icon: 'git-fork', sub: 'Channel, access & limits', compact: 'Access checks',
    note: 'ATLAS checks for reserved channels first, then checks the server, author, trigger and rate limits. Mentions and replies normally trigger chat. ATLAS can occasionally chime in on its own in selected channels.',
  },
  reserved: {
    label: 'Reserved channels', icon: 'lock-keyhole', sub: 'Admissions & Danger Room',
    note: 'Applications and training simulations have separate workflows. Their channels stay out of ordinary chat even when those features are off.',
  },
  stop: {
    label: 'Skip or decline', icon: 'circle-slash', sub: 'Ignore or send a notice',
    note: 'ATLAS ignores other bots. It can decline a direct message or warn about a rate limit, then stay silent on repeats.',
  },
  order: {
    label: 'Ordered handlers', icon: 'list-ordered', sub: 'First match wins', compact: 'First match wins',
    note: 'Python checks protected requests first, then tries local actions in order. The first handler that takes the request ends the search.',
  },
  special: {
    label: 'Protected tasks', icon: 'shield-check', sub: 'Records & Atlas Core', compact: 'Role checks',
    note: 'Protected records and the Atlas Core staff workspace have their own access checks. A task can use a separate model call without putting private material into chat memory.',
  },
  local: {
    label: 'Local actions', icon: 'terminal', sub: 'No model call', compact: 'No model',
    note: 'Python can retrieve a menu, attach a saved recipe, dispatch a unit or report a status. Each handler uses only the data it needs.',
  },
  store: {
    label: 'SQLite memory', icon: 'database', sub: 'Profiles, facts & lore',
    note: 'SQLite holds profiles, facts and lore for recall. Menus have their own store. Permissions come from current Discord roles.',
  },
  context: {
    label: 'Build context', icon: 'layers', sub: 'Roles, history & recall', compact: 'Roles & history',
    note: 'Python combines Discord roles and channel details with filtered recent messages, permitted lore and relevant memories from SQLite.',
  },
  model: {
    label: 'Chat model', icon: 'bot', sub: 'Generate a reply',
    note: 'Python sends the selected context to a configurable chat model. If generation fails, ATLAS can send a prepared response.',
  },
  reply: {
    label: 'Discord reply', icon: 'reply',
    note: 'ATLAS replies in Discord. Only eligible exchanges from the addressed chat route enter the memory queue.',
  },
  batch: {
    label: 'Extract facts', icon: 'layers-2', sub: 'Chat only · in batches', compact: 'Chat batches only',
    note: 'ATLAS queues eligible exchanges after replying. By default, it sends eight at a time to a separate model call. Python checks the extracted facts before saving them.',
  },
};

type NodeId = keyof typeof nodes;
type Step = [node: NodeId, caption: string];

interface Example {
  label: string;
  option?: string;
  message: string;
  answer?: string;
  summary: string;
  steps: Step[];
}

const input: Step = ['input', 'The Discord bot receives a new message.'];
const gate: Step = ['gate', 'ATLAS checks the channel, sender, trigger and rate limit.'];

export const examples: Example[] = [
  {
    label: 'Role-play question',
    option: 'Role-play',
    message: '@ATLAS, who has the brass key?',
    answer: 'Wren traded her lantern for it two nights ago.',
    summary: 'ATLAS recalls who has the key. In this example, the reply fills a batch of eight exchanges, so a second model call extracts facts for future chats.',
    steps: [
      input, gate,
      ['order', 'No handler takes the request, so ATLAS prepares a chat reply.'],
      ['context', 'Python combines Discord roles, recent chat and relevant SQLite memories.'],
      ['model', 'ATLAS sends the selected context to the chat model.'],
      ['reply', 'ATLAS posts the answer before updating memory.'],
      ['batch', 'The eighth exchange fills the default batch. ATLAS extracts facts, checks them and saves accepted facts in SQLite.'],
    ],
  },
  {
    label: 'Lunch menu',
    message: '@ATLAS, what’s on the lunch menu?',
    answer: 'Today’s lunch includes falafel pita and lemon-garlic salmon.',
    summary: 'Python looks up the menu in the cafeteria’s SQLite store and replies directly. This request skips both chat generation and memory extraction.',
    steps: [
      input, gate,
      ['order', 'The cafeteria handler recognizes a lunch request.'],
      ['local', 'Python retrieves today’s menu from the cafeteria database.'],
      ['reply', 'ATLAS posts the menu without calling a model.'],
    ],
  },
  {
    label: 'Admissions channel',
    option: 'Admissions',
    message: 'A member posts in a private application channel.',
    summary: 'The admissions workflow takes this message before general routing. The draft stays out of chat and memory, even if admissions is disabled.',
    steps: [
      input,
      ['gate', 'The channel belongs to the admissions workflow.'],
      ['reserved', 'The admissions workflow keeps the application private.'],
    ],
  },
  {
    label: 'Staff workspace',
    option: 'Atlas Core',
    message: 'A student posts a feature request in the Atlas Core forum.',
    summary: 'The Atlas Core handler checks live permissions and declines this request. It never reaches ordinary chat or role-play memory.',
    steps: [
      input, gate,
      ['order', 'The staff workspace has its own handler.'],
      ['special', 'The author lacks staff access. Atlas Core declines the request.'],
    ],
  },
  {
    label: 'Another bot’s post',
    option: 'Another bot',
    message: 'Another bot posts a reminder in the lounge.',
    summary: 'ATLAS sees that another bot sent this message and stays silent. The request ends before the handlers run.',
    steps: [
      input,
      ['gate', 'The author is a bot.'],
      ['stop', 'ATLAS ignores the other bot’s message.'],
    ],
  },
];

// Supply the same highlights for the initial static drawing and each playback step.
// SQLite feeds context and receives validated facts, outside the numbered request path.
export function trace(example: Example, count = example.steps.length) {
  const path = example.steps.slice(0, count).map(([node]) => node);
  const numbers = new Map<string, number>(path.map((id, i) => [id, i + 1]));
  const edges = new Set(path.slice(1).map((id, i) => path[i] + '-' + id));
  if (numbers.has('context')) edges.add('store-context');
  if (numbers.has('batch')) edges.add('batch-store');
  const active = (id: string) => numbers.has(id) || (id === 'store' && numbers.has('context'));
  return { numbers, edges, active };
}
