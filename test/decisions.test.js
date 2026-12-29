// Run with: node --test test/*.test.js
//
// The Storyteller-free catalogue (resources/decisions) that decisions.njk draws: every released
// character has exactly one entry, every point is well formed and only uses shared rules that
// exist, and every character on the guide's scripts is catalogued.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'resources', 'decisions');
const roles = require(path.join(__dirname, '..', 'resources', 'data', 'roles.json'));
const globals = require(path.join(dir, 'globals.json')).rules.map(r => r.id);
const scripts = require(path.join(dir, 'scripts.json')).scripts;
const entries = fs.readdirSync(dir).filter(f => /^characters-\d+\.json$/.test(f))
  .flatMap(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).characters.map(e => ({ ...e, file: f })));
const byId = new Map(entries.map(e => [e.id, e]));

const KINDS = ['setup', 'info-choice', 'malfunction', 'registration', 'might', 'st-pick', 'madness', 'free-form', 'timing', 'rules-break', 'jinx'];
const STATUS = ['automated', 'rewrite', 'human'];

test('one entry per released character, plus the Understudy', () => {
  const ids = entries.map(e => e.id);
  assert.deepStrictEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], 'duplicate entries');
  const missing = roles.map(r => r.id).filter(id => !byId.has(id));
  assert.deepStrictEqual(missing, [], 'characters without an entry');
  assert.ok(byId.has('understudy'), 'the Understudy has an entry');
});

test('entries and points are well formed', () => {
  const pointIds = new Set();
  for (const e of entries) {
    assert.ok(STATUS.includes(e.status), `${e.id}: status ${e.status}`);
    assert.ok(Array.isArray(e.points), `${e.id}: points`);
    for (const p of e.points) {
      assert.ok(p.id && !pointIds.has(p.id), `${e.id}: point id ${p.id} missing or repeated`);
      pointIds.add(p.id);
      assert.ok(KINDS.includes(p.kind), `${p.id}: kind ${p.kind}`);
      assert.ok(p.decides && p.rule, `${p.id}: decides and rule`);
      for (const u of p.uses || []) assert.ok(globals.includes(u), `${p.id}: unknown shared rule ${u}`);
      const walk = t => {
        if (t == null || typeof t === 'string') return;
        assert.ok(typeof t.if === 'string' && ('then' in t || 'else' in t), `${p.id}: tree node`);
        walk(t.then); walk(t.else);
      };
      walk(p.tree);
    }
  }
});

test('no rule leaves the decision to a person', () => {
  const bad = /storyteller (decides|chooses|judges|may choose)|at the storyteller's discretion/i;
  for (const e of entries) for (const p of e.points) {
    assert.ok(!bad.test(p.rule), `${p.id}: rule still hands the choice to the Storyteller`);
  }
});

test('every character on the guide scripts is catalogued', () => {
  for (const s of scripts) {
    const missing = s.characters.filter(id => !byId.has(id));
    assert.deepStrictEqual(missing, [], `${s.name}`);
  }
});
