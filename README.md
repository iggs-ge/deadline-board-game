# Deadline

A tabletop card game for 2–8 people. Each player runs a Scrum team at one software company. Teams share jobs and work toward one launch across nine sprints.

**Reverse Deadline** is the default. When the product launches, the highest score wins. When it misses, the lowest score wins. Tied winners share victory. In **Standard**, a missed launch means everyone loses. Use one edition throughout a game.

## Play

- Open **How to play** for the illustrated rulebook. [Quick start](public/Deadline-table-guide.pdf), [full rules](public/Deadline-rules.pdf) and [print kit](public/Deadline-play-kit.pdf) cover Reverse Deadline.
- Use **Guided practice** to try one role against three computer teams. Choose **Play locally** to share a screen with friends. For the first game, try four randomly assigned roles.
- After the first sprint, expand **Score history** and **How Sprint 1 scored**. Review the markers and bonuses on each job, then check the company credits.
- A local match can resume in the same tab after a refresh if browser storage is available. Practice restarts on refresh. The site has no online matchmaking, account system or checkout.

## Local development

Use Node.js 22 and npm. Install from the lockfile with `npm ci` and run `npm run dev`. Open the local address printed by Vite. The game runs entirely in the browser. No API key or environment file is required.

| Command | What it checks |
|---|---|
| `npm test` | Deck, print files, scoring, role limits, practice, replay and short simulations |
| `npm run build` | TypeScript checks and production assets in `dist` |
| `npm run preview` | Local preview of the production build |
| `npm run test:balance` | Longer tournament across 24 scenarios at each table size |

## Where to make changes

- [Entry point](index.tsx) selects the current page. [Landing](Landing.tsx) and [Handbook](Handbook.tsx) contain the player guide.
- [Game engine](sprintEngine.ts) controls legal moves, scoring and launch outcomes. [Local play](Sprint.tsx) and [Reverse practice](reverseCoach.ts) use those rules.
- [Feature data](data/features.json) supplies the deck. The current edition uses 70 jobs with at least two squares. [Print manifest](print-manifest.json) and [release checks](release-check.mjs) verify the published set. After any change, compare the game, guide and physical cards before updating the manifest.
- Earlier design documents, events and old page components in the full development repository describe a different edition. The active entry point and matching printable rules define this release. Events are outside this release.

Read the [release guide](RELEASE.md) before publishing. See the [balance workflow](BALANCE.md) for simulation assumptions. The release candidate still needs independent player trials and a physical proof before a manufacturing decision.
