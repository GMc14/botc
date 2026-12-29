// The Storyteller-free guide (decisions.njk): one tab per script in resources/decisions/scripts.json.
// Each tab lists the script's characters by team, and under each one every point where a Storyteller
// would decide something, with the rule that replaces it (characters-*.json) drawn as a flow:
// when → what the Storyteller would decide → the rule, with if/then/else trees as branches.
// Shared rules (globals.json) are chips that open the "Shared rules" list at that rule.

const V = '20261229a';
const BASE = '/games/botc/resources';
const TEAMS = { townsfolk: 'Townsfolk', outsider: 'Outsiders', minion: 'Minions', demon: 'Demons', traveller: 'Travellers', fabled: 'Fabled', loric: 'Loric' };
const EVIL = new Set(['minion', 'demon']);
const PLAIN_ONLY = new Set(['fabled', 'loric']);
const KINDS = {
  setup: 'Setup', 'info-choice': 'Which info', malfunction: 'Drunk / poisoned', registration: 'Registration',
  might: '"Might"', 'st-pick': 'Storyteller picks', madness: 'Madness', 'free-form': 'Free speech',
  timing: 'Timing', 'rules-break': 'Rule-breaking', jinx: 'Jinx',
};
const STATUS = {
  automated: ['Fixed rules', 'Every decision here is replaced by a published rule as the game is written.'],
  rewrite: ['Rule change', 'Replaced by a published rule, but only with a change to how the character works (see its points).'],
  human: ['Needs a human', 'No deterministic replacement yet: this character is left off Storyteller-free games.'],
  missing: ['Not catalogued', 'This character has no catalogue entry yet.'],
};

// "Hide characters with nothing to decide": '1' or absent. localStorage is the cache; the site's
// /scripts/account-sync.js keeps registered keys on the signed-in account.
const HIDE_KEY = 'gmc14.botc.hideUndecided';
(window.gmc14Sync = window.gmc14Sync || []).push(HIDE_KEY);
let hideEmpty = false;
const readHide = () => { try { hideEmpty = localStorage.getItem(HIDE_KEY) === '1'; } catch { /* private mode: this visit only */ } };
function applyHide() {
  $('dg-panel').classList.toggle('dg-hide-empty', hideEmpty);
  const box = $('dg-hide');
  if (box) box.checked = hideEmpty;
}
function setHide(on) {
  hideEmpty = on;
  try { if (on) localStorage.setItem(HIDE_KEY, '1'); else localStorage.removeItem(HIDE_KEY); } catch { /* private mode */ }
  applyHide();
}

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function get(path, optional) {
  const res = await fetch(`${BASE}/${path}?v=${V}`);
  if (!res.ok) {
    if (optional) return null;
    throw new Error(`${path}: ${res.status}`);
  }
  return res.json();
}

function icon(r, size) {
  const order = PLAIN_ONLY.has(r.team) ? [''] : EVIL.has(r.team) ? ['_e', '', '_g'] : ['_g', '', '_e'];
  const urls = r.edition ? order.map(s => `${BASE}/characters/${r.edition}/${r.id}${s}.webp`) : [];
  const img = el('img', 'dg-icon');
  img.alt = '';
  img.width = img.height = size;
  img.loading = 'lazy';
  if (!urls.length) { img.src = '/games/botc/favicon.svg'; return img; }
  let i = 0;
  img.src = urls[0];
  img.addEventListener('error', () => { if (++i < urls.length) img.src = urls[i]; else img.src = '/games/botc/favicon.svg'; });
  return img;
}

let roles = {}, entries = {}, globals = [], scripts = [], jinxes = [];

function openGlobal(id) {
  const box = $('dg-globals');
  box.open = true;
  const target = $(`dg-g-${id}`);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.classList.remove('dg-flash');
  void target.offsetWidth;
  target.classList.add('dg-flash');
}

function chips(uses) {
  const wrap = el('div', 'dg-uses');
  for (const id of uses || []) {
    const g = globals.find(x => x.id === id);
    const b = el('button', 'dg-chip', g ? g.title : id);
    b.type = 'button';
    b.title = g ? `${g.title}: ${g.summary}` : id;
    b.addEventListener('click', () => openGlobal(id));
    wrap.append(b);
  }
  return wrap;
}

function tree(node) {
  if (node == null) return el('span');
  if (typeof node === 'string') return el('div', 'dg-leaf', node);
  const box = el('div', 'dg-tree');
  const q = el('div', 'dg-if');
  q.append(el('span', 'dg-if-tag', 'If'), document.createTextNode(` ${node.if}`));
  box.append(q);
  const branches = el('div', 'dg-branches');
  for (const [key, label, cls] of [['then', 'Yes', 'dg-yes'], ['else', 'No', 'dg-no']]) {
    if (node[key] == null) continue;
    const b = el('div', `dg-branch ${cls}`);
    b.append(el('span', 'dg-branch-tag', label), tree(node[key]));
    branches.append(b);
  }
  box.append(branches);
  return box;
}

function point(p) {
  const box = el('div', `dg-point dg-k-${p.kind || 'other'}`);
  const head = el('div', 'dg-point-head');
  const kind = el('span', 'dg-kind', KINDS[p.kind] || p.kind || 'Decision');
  kind.title = `Kind of decision: ${KINDS[p.kind] || p.kind}`;
  head.append(kind);
  if (p.when) head.append(el('span', 'dg-when', p.when));
  box.append(head);
  const flow = el('div', 'dg-flow');
  const was = el('div', 'dg-step dg-was');
  was.append(el('span', 'dg-step-tag', 'Storyteller would decide'), el('p', null, p.decides || ''));
  const now = el('div', 'dg-step dg-now');
  now.append(el('span', 'dg-step-tag', 'Instead'), el('p', null, p.rule || ''));
  flow.append(was, el('span', 'dg-arrow', '→'), now);
  box.append(flow);
  if (p.tree) box.append(tree(p.tree));
  if (p.uses?.length) box.append(chips(p.uses));
  return box;
}

// Catalogued, with no decision points: what the hide toggle hides
const undecided = id => !!entries[id] && !entries[id].points?.length;

function hideToggle(n) {
  const label = el('label', 'dg-hide');
  label.title = `${n} character${n > 1 ? 's' : ''} on this script never need${n > 1 ? '' : 's'} a Storyteller's decision`;
  const box = el('input');
  box.type = 'checkbox';
  box.id = 'dg-hide';
  box.addEventListener('change', () => setHide(box.checked));
  label.append(box, el('span', null, `Hide characters with nothing to decide (${n})`));
  return label;
}

function character(id) {
  const r = roles[id] || { id, name: id, team: 'townsfolk' };
  const e = entries[id];
  const status = e ? e.status || 'automated' : 'missing';
  const card = el('article', `dg-char dg-s-${status}`);
  card.id = `dg-c-${id}`;
  if (undecided(id)) card.classList.add('dg-empty');
  const head = el('header', 'dg-char-head');
  head.append(icon(r, 56));
  const who = el('div', 'dg-who');
  who.append(el('h4', null, r.name || e?.name || id), el('p', 'dg-ability', r.ability || e?.ability || ''));
  head.append(who);
  const badge = el('span', `dg-badge dg-b-${status}`, STATUS[status][0]);
  badge.title = STATUS[status][1];
  head.append(badge);
  card.append(head);
  const pts = e?.points || [];
  if (!e) card.append(el('p', 'dg-none', 'Not in the catalogue yet.'));
  else if (!pts.length) card.append(el('p', 'dg-none', 'Nothing for a Storyteller to decide.'));
  else {
    const list = el('div', 'dg-points');
    pts.forEach(p => list.append(point(p)));
    card.append(list);
  }
  return card;
}

function verdict(ids) {
  const st = ids.map(id => entries[id] ? entries[id].status || 'automated' : 'missing');
  const n = k => st.filter(s => s === k).length;
  if (n('missing')) return ['missing', `${n('missing')} character${n('missing') > 1 ? 's' : ''} not catalogued yet`];
  if (n('human')) return ['human', `Needs a human for ${n('human')} character${n('human') > 1 ? 's' : ''}`];
  if (n('rewrite')) return ['rewrite', `Storyteller-free with ${n('rewrite')} rule change${n('rewrite') > 1 ? 's' : ''}`];
  return ['automated', 'Storyteller-free as written'];
}

function show(s) {
  for (const b of $('dg-tabs').children) b.setAttribute('aria-selected', String(b.dataset.slug === s.slug));
  const panel = $('dg-panel');
  const ids = s.characters.filter(id => id !== '_meta');
  const head = el('header', 'dg-script-head');
  const h = el('h2', null, s.name);
  const by = el('p', 'dg-by');
  by.append(document.createTextNode(`by ${s.author || 'unknown'} · ${s.type} · ${ids.length} characters · `));
  const a = el('a', null, 'on botcscripts.com');
  a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; a.title = 'Open this script on botcscripts.com';
  a.dataset.onlineOnly = ''; a.dataset.offlineTitle = 'Needs a connection';
  by.append(a);
  const [vk, vt] = verdict(ids);
  const v = el('p', `dg-verdict dg-b-${vk}`, vt);
  head.append(h, by, v);

  const points = ids.flatMap(id => entries[id]?.points || []);
  const stats = el('div', 'dg-stats');
  const stat = (n, label, tip) => { const b = el('div', 'dg-stat'); b.title = tip; b.append(el('strong', null, String(n)), el('span', null, label)); return b; };
  stats.append(
    stat(points.length, 'decisions replaced', 'Every point on this script where a Storyteller would otherwise choose'),
    stat(ids.filter(id => entries[id] && (entries[id].status || 'automated') === 'automated').length, 'fixed as written', 'Characters whose decisions all have a published rule, with no change to the character'),
    stat(ids.filter(id => entries[id]?.status === 'rewrite').length, 'need a rule change', 'Characters that work without a Storyteller only with a change to how they work'),
    stat(ids.filter(id => entries[id]?.status === 'human').length, 'need a human', 'Characters with no deterministic replacement yet'),
  );
  const kinds = {};
  points.forEach(p => { kinds[p.kind] = (kinds[p.kind] || 0) + 1; });
  const kindRow = el('div', 'dg-kinds');
  Object.entries(kinds).sort((x, y) => y[1] - x[1]).forEach(([k, n]) => {
    const c = el('span', `dg-kind dg-k-${k}`, `${KINDS[k] || k} ${n}`);
    c.title = `${n} decision${n > 1 ? 's' : ''} of this kind on this script`;
    kindRow.append(c);
  });

  const body = el('div', 'dg-body');
  if (s.bootlegger?.length) {
    const bl = el('section', 'dg-boot');
    bl.append(el('h3', null, 'Script rules (Bootlegger)'));
    const ul = el('ul');
    s.bootlegger.forEach(t => ul.append(el('li', null, t)));
    bl.append(ul, el('p', 'dg-note', 'These are fixed rules of the script, so they apply as written.'));
    body.append(bl);
  }
  const onScript = new Set(ids);
  const js = jinxes.flatMap(j => (j.jinx || []).filter(x => onScript.has(j.id) && onScript.has(x.id)).map(x => [j.id, x.id, x.reason]));
  if (js.length) {
    const jb = el('section', 'dg-jinx');
    jb.append(el('h3', null, 'Jinxes on this script'));
    const ul = el('ul');
    js.forEach(([a1, b1, reason]) => { const li = el('li'); li.append(el('strong', null, `${roles[a1]?.name || a1} + ${roles[b1]?.name || b1}: `), document.createTextNode(reason)); ul.append(li); });
    jb.append(ul, el('p', 'dg-note', 'Where a jinx leaves a choice, it is listed under the character it belongs to.'));
    body.append(jb);
  }
  for (const [team, label] of Object.entries(TEAMS)) {
    const list = ids.filter(id => (roles[id]?.team || entries[id]?.team) === team);
    if (!list.length) continue;
    const sec = el('section', `dg-team dg-t-${team}`);
    if (list.every(undecided)) sec.classList.add('dg-empty');
    sec.append(el('h3', null, `${label} (${list.length})`));
    list.forEach(id => sec.append(character(id)));
    body.append(sec);
  }
  const empty = ids.filter(undecided).length;
  panel.replaceChildren(head, stats, kindRow, ...(empty ? [hideToggle(empty)] : []), body);
  applyHide();
}

function select(slugName, push) {
  const s = scripts.find(x => x.slug === slugName) || scripts[0];
  if (push && location.hash !== `#${s.slug}`) history.replaceState(null, '', `#${s.slug}`);
  show(s);
}

function drawGlobals() {
  const list = $('dg-globals-list');
  list.replaceChildren(...globals.map(g => {
    const box = el('section', 'dg-global');
    box.id = `dg-g-${g.id}`;
    box.append(el('h4', null, g.title), el('p', 'dg-g-sum', g.summary));
    const ul = el('ul');
    (g.detail || []).forEach(t => ul.append(el('li', null, t)));
    box.append(ul);
    return box;
  }));
}

async function main() {
  readHide();
  // Another tab changed it, or the account's value arrived
  addEventListener('storage', e => { if (e.key === HIDE_KEY || e.key === null) { readHide(); applyHide(); } });
  const [r, j, g, sc, ...parts] = await Promise.all([
    get('data/roles.json'), get('data/jinxes.json'), get('decisions/globals.json'), get('decisions/scripts.json'),
    ...[1, 2, 3, 4].map(n => get(`decisions/characters-${n}.json`, true)),
  ]);
  r.forEach(x => { roles[x.id] = x; });
  jinxes = j;
  globals = g.rules;
  for (const p of parts) for (const e of p?.characters || []) {
    entries[e.id] = e;
    if (!roles[e.id] && e.name) roles[e.id] = { id: e.id, name: e.name, team: e.team, ability: e.ability };
  }
  scripts = sc.scripts.map(s => ({ ...s, slug: slug(s.name) }));
  const tabs = $('dg-tabs');
  tabs.replaceChildren(...scripts.map(s => {
    const b = el('button', 'dg-tab');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.dataset.slug = s.slug;
    b.title = `${s.name} by ${s.author || 'unknown'}: ${s.characters.length} characters (${s.type})`;
    const [vk] = verdict(s.characters);
    b.append(el('span', `dg-dot dg-b-${vk}`), el('span', null, s.name));
    if (s.type === 'Teensyville') b.append(el('small', null, 'Teensy'));
    b.addEventListener('click', () => select(s.slug, true));
    return b;
  }));
  drawGlobals();
  select(location.hash.slice(1), false);
  addEventListener('hashchange', () => select(location.hash.slice(1), false));
}

main().catch(err => {
  $('dg-panel').replaceChildren(el('p', 'dg-loading', `Could not load the catalogue: ${err.message}`));
});
