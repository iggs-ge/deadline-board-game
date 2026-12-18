# Deadline · 1.0.0 RC2

The local-play website and printable game use Reverse Deadline as the main edition. Both modes have separate guided practice. Reverse Deadline opens a four-team lesson with three computer teams and one human player. The legacy draft and event prototypes are outside the main guide. Do not combine those rules with these cards.

## Run or publish the website

Use a Node 22 environment with npm. Run `npm ci`, `npm test` and `npm run build`. Use `npm run preview` for a local production check or `npm run dev` during editing. `npm run test:balance` runs the full tournament. No secrets, database or accounts are required.

Publish the contents of dist, including assets and the PDFs, to the same directory on a static HTTPS host. The prebuilt website zip has index.html at its root. Use a directory URL ending in a slash. Serve JavaScript and PDF files with their correct types. Cache hashed assets long term and revalidate index.html and all three PDFs each release. Retain THIRD-PARTY.txt and the prior build. Roll back by restoring the complete previous directory.

After deployment, open a clean browser, check all three downloads, play a round with four players and use undo. Inspect the phone layout. Standard and Reverse Deadline must show different failed-launch outcomes. Direct links include `?view=play&reverse`, `?standard` and `?view=practice`. Open `?view=lesson` for Reverse Deadline practice and `?view=practice` for Standard. Both are local lessons with no network play. The Reverse lesson uses the same opening each time. Old tutorial bookmarks open that lesson. Local play means sharing one screen. Each local mode retains one game in session storage in the current browser tab. Restore it from Play locally after a refresh. Discard removes that mode’s game. Closing the tab, changing devices, disabling storage or clearing site data can lose it. Practice resets on refresh. No game data is uploaded. Do not advertise remote play, payment processing or persistent accounts.

Both local modes and the Reverse practice lesson include score history. Select How Sprint 1 scored after the first settlement to check points by job, bonus reasons, company credits and any discarded pairs. Later sprints have their own rows. In Standard, points appear immediately and the history groups them at the end of the sprint. Reverse shows the remaining launch gap if the queued jobs score unchanged. It excludes future moves, pending fixes and cleanup credits. Check it after one sprint and after undoing the last action. Use Guided practice for a single-player teaching aid. It always opens on the same deal. Hints are examples, not an optimal strategy.

## Releasing another edition

Keep the engine authoritative. Rebuild PDFs and update public assets after rule or deck edits. Check the setup table, score examples, cut scope, release carryover, card order and the deck of 70 job cards with two or more slots. Exclude legacy point and ability fields. The printable files cover Reverse Deadline only. The print button on the Standard guide produces that mode's rules separately. Use BALANCE.md for seed and policy details.

Before a public sale, complete the physical pilot, supplier proof and business checks in the launch pack. No payment or supplier commitments have been made.

## Playing this edition

At six players, start with four flexible company credits. In a duel, you can review a job your rival finished even if you helped. At other table sizes, you must have no markers on it. A review uses the first-pass bonus. Score completed jobs at sprint end. See the matching rules and print kit in public.
