# Madness without a Storyteller

Status: draft rules for Storyteller-free play. Nothing here is built yet.

Normally the Storyteller decides whether a mad player "broke madness". Here no one judges that. A player who knows nothing about who is mad tries to spot it. If a mad player convinced the table, they're safe. If they were unconvincing, or told the wrong person, they can be caught.

The player who does the catching is the **Understudy**, a new Outsider who has a reason of their own to catch a mad player, even one on their own team.

---

## Claims are tokens
- **To claim a character, a player takes that character's token.** In the app this means tapping it, and it shows next to their name for everyone to see.
- A claim is always **public**. What players say in private chats never counts as a claim.
- Nobody has to hold a token. A player can put theirs down, or take a different one, at any time during the day. Every take and put-down goes in the public log.
- **Each character has one token.** Taking a token someone else holds is a counterclaim: it moves to the new claimant, and the log keeps both claims.

### Madness means claiming publicly that day
| Source | The mad player must | If they don't |
|---|---|---|
| **Cerenovus** (mad as C) | take C's token at some point that day, then take no other token for the rest of the day | they die at dusk |
| **Mutant** | never take an Outsider token | they are executed at once, and the day ends |
| **Harpy** (mad that Y is evil) | put an "evil" marker on Y's seat that day, and keep it there until the end of the day | they and Y both die at dusk |
| **Pixie** (mad as P) | have taken P's token, and taken no other token since, when P dies | they don't gain P's ability |

These checks are mechanical, read straight from the claim log.

**Counterclaims don't hurt the mad player.** If someone takes C's token from them, they have still claimed C. The only thing they must not do is take a different token afterwards.

Claiming isn't enough to be safe. A mad player who claims unconvincingly can still be caught by the Understudy that night and die.

---

## The Understudy (Outsider)

> **Understudy** — Each night\*, choose a player: if they were mad today, they die & you become their character and alignment. You lose unless you do this, even if your team wins.

### Guessing
- **Once per day cycle:** one secret choice each night. There is no choice on the first night, because nobody has been mad yet.
- **"Mad today"** means the player was under madness during the day that just ended:
  - **Cerenovus:** the player chosen the night before, made mad about a character for that day, who claimed it and survived dusk.
  - **Harpy:** the first player, made mad that the second is evil for that day, who marked them and survived dusk.
  - **Mutant:** sober and healthy, and so always mad about not being an Outsider.
  - **Pixie:** has taken P's token and taken no other since.
- **A wrong guess** costs nothing. Nobody dies, and the Understudy can guess again the next night. Their only clue that it failed is that their character stayed the same.
- **The guess is secret.** The death it causes looks like any other night death, so the town can't tell an Understudy kill from a Demon kill.

### A correct guess
1. The mad player dies.
2. The Understudy becomes that player's character **and alignment**. Catching a mad Minion makes the Understudy an evil Minion. The Understudy learns their new character and alignment, the way a Pit-Hag change works.
3. The Understudy's lose condition is satisfied for good. From then on they win or lose with their new team.
4. Any ability "when you die" on the mad player's character triggers as normal.
5. **Catching a mad Demon** makes the Understudy the Demon. The old Demon's player dies, but the game goes on, because a Demon is still alive (as with the Scarlet Woman).
6. **What the evil team learns:** nothing. The Demon and Minions are not told who the Understudy has become, unless the new character's own ability says they learn it.

### The lose condition
- An Understudy who never guesses correctly, and never escapes (below), **loses**, even if good wins. This is a personal result, like the Politician's.
- That is what makes the Understudy want to expose a mad teammate. Their own win needs it.

### Escape: naming a dead Cerenovus or Harpy
When the Cerenovus or Harpy dies, its madness stops, and the Understudy may have nobody left to catch. Each of them gives the Understudy one chance to lift their curse:

- The chance opens after **the first day with none of that Minion's madness** following its death. Other madness (a Mutant, a Pixie, the other Minion) doesn't count and doesn't delay it.
- For that one night, **the dead Minion counts as mad**, for the Understudy's choice only.
- If the Understudy chooses that Minion's player that night:
  - their lose condition is lifted;
  - they become a **plain good player**, with no ability and no lose condition, and win or lose with good;
  - nobody dies, because the Minion is already dead.
- If they choose anyone else that night, the choice works as usual: a player who was mad that day still counts. Then that chance is gone.
- If the Understudy is drunk or poisoned that night, that chance is lost.

Example: the Cerenovus is executed on day 3. On night 3 the Understudy can still catch the player who was mad on day 3. Day 4 has no Cerenovus madness, so on night 4 the Understudy may name the Cerenovus's player. A Harpy works the same way.

**Both in play:** each death opens its own window. If both windows fall on the same night, naming either dead Minion lifts the curse.

**Other madness still going:** a Mutant or Pixie who is still mad, or the other Minion if still alive, doesn't change the timing. On the escape night the Understudy has a choice: name the dead Minion and become a plain good player, or try to catch someone else who is mad and take their character. Either way they make one choice. If they miss the escape, any madness that's still going stays catchable on later nights.

The timing depends only on the dead Minion, never on what other madness is in play, so the window reveals nothing else to the Understudy.

### Setup
- The Understudy can be in play only when a madness source is in play: Cerenovus, Harpy, Mutant or Pixie.
- This is deliberate hidden-state information. The Understudy knows madness is out there, and so does anyone they convince that they're the Understudy.

### Drunk or poisoned
- The choice has no effect: nobody dies and nothing changes. The Understudy learns nothing either, because a miss looks the same.

---

## Loric madness: Bigwig and Ventriloquist
With these two, everyone already knows who is mad: the spokesperson is chosen in public, and the fresh claim is made in public. An Understudy would always guess right, so these two use other checks instead.

### Bigwig
> Each nominee chooses a player: until voting, only they may speak & they are mad the nominee is good or they might die.

- The nominee publicly chooses a spokesperson, who may be the nominee. Until the vote, only the spokesperson may speak.
- **The vote is the judge.** If the vote reaches the execution threshold (at least half the living players, counted before anyone dies), the spokesperson failed to convince the table and **dies at once**. This holds even if a tie means the nominee isn't about to die.
- If the vote falls short, the spokesperson lives.
- Nobody rules on what the spokesperson said. What they say is up to them; the stakes do the work.
- The Understudy can't choose the spokesperson: Bigwig madness doesn't count as "mad today".

### Ventriloquist
> If a player is mad as a fresh character during their nomination, they might not die if executed today.

**A fresh claim**
- A nominee is "mad as a fresh character" if, while their nomination is open, they take a token they have never held before in this game (the claim log shows this). They must not take any other token before the vote ends. A counterclaim that takes the token from them doesn't matter.

**Surviving the execution**
- A nominee who made a fresh claim and is executed that day **does not die** if that character is:
  - not in play; and
  - not one of the Demon's three bluffs.
- Otherwise they die as normal.
- A survival tells the table that the declared character is neither in play nor a Demon bluff. That hidden-state hint is deliberate.

---

## How it replaces the Storyteller's judgement
| Normally | Here |
|---|---|
| The Storyteller decides whether a mad player claimed the character at all. | The token shows it: no public claim that day means death at dusk. |
| The Storyteller decides a mad player "wasn't convincing" and maybe executes them. | Only the Understudy can punish an unconvincing claim, and only by naming the right player. |
| Telling a friend "I'm mad" is a break the Storyteller has to notice. | If that friend is the Understudy, or tells them, the leak gets punished by a player. |

The Cerenovus, Harpy and Mutant abilities stay as written. The Storyteller's "might be executed / might die" becomes two fixed consequences: dying for not claiming publicly, and dying when the Understudy catches you.

---

## Open points
- None right now.
