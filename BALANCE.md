# Reverse deadline playtest workflow

Run from the repository root with dependencies installed. Use the same game engine as local play. The other modes retain standard rules.

1. Run `npm run build` and `node sprint-check.mjs 25` for standard play. Start a small screen with `node balance.mjs 50 10000 same,low,half,pickBlocked`. Each run checks legal specialist slots, blocked and mandatory moves, Junior, powers, fallback, both endings and a discarded pair. Games must complete 18 normal turns per player with every role exactly once. The engine rejects illegal moves.
2. Change one rule. Compare with the same count and seed range. Random draws can diverge after the changed decision. Check starter and fixed-seat shares separately under identical play. Check blocked turns and power use by role. Compare individual win shares with 1/N and a group's combined share with its fraction of seats. Inspect early and late low strategies, denied work and role selection. Retain counterexamples.
3. Freeze rules and use new seeds. Run `node balance.mjs 2000 7254000 > results.csv` in a shell with UTF-8 output. The first number is games per scenario per player count. The second starts the contiguous seed range. The default sweep runs 24 scenarios at 2–8 players. Look for recurring differences across deals and policies. A few percentage points at 2,000 games can be sampling noise. Output includes the seed, goals and seat ranges. The engine deck SHA-256 is printed to stderr.
4. In local play check a phone and desktop, keyboard start, role planning, undo, pass restrictions, totals at releases and winners. At a physical table play two games swapping seats. Ask each player privately when they began aiming high or low. Record whether the last player could decide the winner without improving their own chances. Repeat with a fresh group using only written rules.

## Reading the results

The focus seat rotates by game. Ties split one win evenly. All rates are percentages except blocked turns per assigned sprint. Plans and flips count decisions. Low group share counts permanent low policies only. For pivot and holdout use focus share. Teams see the board, scores, release gap and role options. Bots evaluate one action at a time, use a 4.5% chance of random legal placement on non-skipped actions, and cannot inspect future cards. The outgoing Lead compares the number of jobs they can play for each assignment, preferring fewer for persistent low policies. Negotiation, memory and deep lookahead are absent.

- same, team and greedy seat identical points, assistance and closing bots respectively. mix draws from points, build, close, assist and random.
- points, build, close, assist and random put one such bot against mixed seats. They value immediate scores, concentrating markers, finishing work, helping launch or arbitrary legal play.
- low spreads work. deny avoids company credits. stall also looks for a scope cut to avoid a bonus. pivot aims low while trailing at minimum score in the last three sprints before launch. holdout switches when behind the leader from sprint six. Otherwise both use the points policy.
- two, half (rounded up) and all alternate low and denial bots in that many seats. soloHigh puts one helper against low seats. Some compositions coincide at small counts.
- pickLead and pickJunior assign the focus points player that opening role. pickBlocked lets a low player choose the specialist with the fewest eligible jobs on the opening board, a stress test even if roles would be chosen earlier.

- always and avoid test one player requesting every eligible review or never requesting one. attack has every seat take reviews. Other bots use an explicit review probability per eligible window (3% for low, 80% for assist, 45% for random, 32% otherwise). They choose the first eligible finished job. The test simulates independent low scorers, not explicit negotiation.
- reviewsPerGame counts requests. resolvedPerGame counts fixes. A request can survive sprint boundaries. The unscored queue is visible to humans. Bots use posted scores, simple immediate move estimates and no forward search.

## Physical variant

Use standard setup with reverse targets 9, 15, 21, 27, 32, 38, 44 for 2 through 8 players. Begin with two flexible credits for three players, three for four through six, five for seven, six for eight and zero for two. Set nine roles in a circle with each team's starting role at their position. Shuffle offsets 1–8 for sprints 2–9. Each offset is measured clockwise from the initial position. After sprints 1, 3, 5 and 7 the outgoing Team Lead may swap the next two offsets for everyone. Keep the order if absent.

Take normal moves when possible. After the second normal placement use a legal unspent bonus. Specialists may reuse their position only when no other position fits and must always match or use Any. A cut ends the turn. Junior has no voluntary pass. The lead bonus applies only on jobs with at least three squares. Two FE markers by one player on a two-square job thus pay two. A split pays one each and adds a flexible teamwork credit for a normal shipment.

Move finished jobs aside, refill immediately and score at sprint end. One first-pass request per sprint may replace a bonus on a different team's finished job. No cut, repeat or concurrent requests. Preserve the original job. Players may repeat the final square with a legal move. Score the original card at sprint end, with a point each to requester and fixer, even if the same player. Add two flexible credits for 2–5 players or one for 6–8. Unresolved work stays out of the normal carryover selection. After sprint nine only original markers count toward discarded pairs.

After applying carryover, pool markers on discarded unfinished cards each release. Add one flexible credit per pair and drop leftovers. No personal points. For example, five discarded markers yield two credits. Check launch after the final review. Highest wins on launch, lowest wins on a miss. All tied winners share victory.

## Later experiment — shared sprint events

Wait until the base game is balanced and the designers explicitly approve this version. Keep events out of the baseline rules and simulations until then.

Test revealing one shared event at the start of each sprint before the first turn. Everyone sees its effect before choosing a job. Candidate effects include an extra legal placement for each team or a temporary freeze on one job that preserves existing markers. Compare against the approved baseline on the same deals before adopting any effects.

## Table audit

Run `node table-audit.mjs 150` for 1,050 games. This test uses legal moves from the engine, then independently sums score, launch credits, discarded pairs, and review rewards from the prior board. It checks card identities through reshuffles, counts held markers, verifies unchanged undo states and replays a subset of moves. The tournament models automatic specialist choices and legal moves, not human play.
