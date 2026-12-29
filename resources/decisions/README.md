# Storyteller decision-point catalogue

Every place where a Storyteller would make a choice, per character, with the deterministic rule that replaces it. Read by the guide page (`/games/botc/decisions/`).

- `globals.json` — the shared rules (SEED, BAG, BLUFFS, FALSE, REGISTER, MIGHT, PICK, MAD, FORM, DEATH, HUMAN).
- `characters-*.json` — one entry per character in `../data/roles.json`, plus the homebrew Understudy.
- `scripts.json` — the scripts the guide page has tabs for (top 12 on botcscripts.com by score, fetched 2026-12-29).

Design rulings behind this: `docs/madness-rules.md`, and in short — no human Storyteller; rules may test hidden state ("if any of a–f is in play"); every draw comes from a committed, later-revealed seed; subjective rulings become player mechanics.

## Entry schema

```json
{
  "id": "washerwoman",
  "status": "automated",
  "points": [
    {
      "id": "washerwoman.show",
      "kind": "info-choice",
      "when": "First night",
      "decides": "Which Townsfolk to show, and which other player is the decoy",
      "rule": "Seeded pick of an in-play Townsfolk (not the Washerwoman); seeded pick of the decoy among all other players.",
      "uses": ["PICK"]
    },
    {
      "id": "washerwoman.false",
      "kind": "malfunction",
      "when": "First night, if drunk or poisoned",
      "decides": "What false information to give",
      "rule": "FALSE: any 2 players and any Townsfolk on the script.",
      "tree": { "if": "a Townsfolk not in play is on the script", "then": "show one of those (seeded) on two seeded players", "else": "FALSE default" },
      "uses": ["FALSE"]
    }
  ]
}
```

- `status`: `automated` (every point has a rule), `rewrite` (works only with a rule change written here, e.g. madness or free-form speech), `human` (no replacement yet; see HUMAN).
- `kind`: `setup`, `info-choice`, `malfunction`, `registration`, `might`, `st-pick`, `madness`, `free-form`, `timing`, `rules-break`.
- `tree` (optional): `{ "if": text, "then": tree|text, "else": tree|text }`, nested as deep as needed. Conditions may use hidden state.
- `uses`: ids from `globals.json`.
- A character with nothing to decide has `"points": []` and `status: "automated"`.
- Every info character also gets a `malfunction` point, because drunkenness and poisoning make the Storyteller choose what to say.
