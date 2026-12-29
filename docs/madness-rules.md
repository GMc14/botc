# Madness without a Storyteller

Status: draft rules for Storyteller-free play. Nothing here is built yet.

Normally the Storyteller decides whether a player "broke madness". These rules replace that call with two parts:

1. **The claim slot.** The engine checks it. Breaking madness in the slot is a plain fact, and the penalty follows automatically.
2. **The Inquisitor.** Players hunt for it. A player can keep the slot right but still play the madness unconvincingly. Catching that is now a player's job, done at their own risk.

Each penalty that the ability text says "might" happen **always** happens here. Nobody chooses whether it does.

---

## 1. The claim slot

### 1.1 The slot
- Every player has one public **claim slot**. It holds a character on the script, or **No claim**.
- Everyone can see every slot at all times, alive or dead.
- Every change is public and goes in the game log with the day and time.

### 1.2 Dawn claims
- Every dawn, before the day begins, each living player privately submits a claim. Keeping the current one counts as a submission.
- All dawn claims are revealed at once. Everyone has the same chance to change, so a change at dawn does not by itself point to anyone.
- A player who submits nothing keeps their current claim.

### 1.3 Changes during the day
- During the day a player may change their slot at any time, except while a vote is in progress.
- Each change is revealed the moment it is made.
- At night the slots are locked.

### 1.4 Breaking madness in the slot
A player who is mad about a character **breaks madness** when either of these happens:
- their revealed dawn claim is not what their madness requires; or
- they change the slot during the day so that it no longer meets their madness.

The engine checks this at the moment the claim is revealed. It needs no other judgement.

| Source | The player is mad about | The slot must | Break → |
|---|---|---|---|
| **Cerenovus** | being character C (good; Goblin allowed by jinx) | show C all day | Executed at once; the day ends. |
| **Mutant** (sober and healthy) | being an Outsider | never show an Outsider | Executed at once; the day ends. |

"Executed" here is a real execution. It counts as the day's execution, and anything that triggers on execution, such as the Saint, triggers.

### 1.5 Characters that reward madness
| Source | Rule |
|---|---|
| **Pixie** (character P) | The Pixie gains P's ability when P's player dies only if the Pixie's slot showed P without a break from their first dawn claim until that death. The Inquisitor can also strip it (see 2.4). |
| **Ventriloquist** (Loric) | A nominee is "mad as a fresh character" if, when their nomination opens, their slot shows a character they have never claimed before and it stays unchanged until the vote ends. If they are then executed that day, they do not die. |

### 1.6 What the slot cannot show
The Harpy ("mad that B is evil") and the Bigwig ("mad that the nominee is good") make players mad about another player's alignment, not about a character. The slot cannot hold that. For these, only the Inquisitor can catch a break (2.2).

---

## 2. The Inquisitor (new Townsfolk)

> **Inquisitor** — Once per day, publicly accuse a player of madness. If they are mad about it, they broke madness. If not, you die.

### 2.1 Using it
- Any player may announce an Inquisitor accusation, during the day but not while a vote is in progress. This works like a Slayer shot. If the accuser is not the Inquisitor, nothing happens.
- Each Inquisitor gets one accusation per day.
- The accusation is public and goes in the log.

### 2.2 What can be accused
| Form | Correct when |
|---|---|
| "**X is mad that they are C**" | X is under a Cerenovus madness about C, or X is the Pixie and P is C. |
| "**X is mad about being an Outsider**" | X is the Mutant, sober and healthy. |
| "**X is mad that Y is evil**" | The Harpy made X mad that Y is evil, and that madness applies today. |
| "**X is mad that the nominee is good**" | Bigwig in play: X is the speaker the current nominee chose, and the vote has not happened yet. |

The engine checks only whether the madness exists. It does not judge how well X played it: a player who played it perfectly is still caught by a correct accusation. Playing madness well matters because it keeps people from accusing you.

### 2.3 The result
- **Correct:** X broke madness. The penalty from its source applies at once:
  - **Cerenovus, Mutant:** X is executed and the day ends.
  - **Harpy:** X and Y both die.
  - **Bigwig:** X dies.
- **Wrong:** the Inquisitor dies.
- **Drunk or poisoned Inquisitor, or the accuser is not the Inquisitor:** nothing happens. Nobody dies, and the town learns that.

### 2.4 Accusing the Pixie
A correct accusation against the Pixie does not kill anyone, because the Pixie's madness is voluntary. The Pixie loses the ability they were working towards. The Inquisitor survives.

### 2.5 Night order and setup
- The Inquisitor has no night ability and no setup effect.
- It fits only scripts that have at least one madness source (Cerenovus, Mutant, Harpy, Pixie, or the Bigwig). On any other script it is a pure bluff target.

---

## 3. Open points
- **Once per day** may be too strong on scripts with only the Mutant. A once-per-game version is the fallback.
- **Harpy "one or both might die"** is fixed here as "both die". It could instead be a branch of the published decision tree once that exists.
- **An evil twin of the Inquisitor** (a Minion who hunts good players' madness) is not covered here.
