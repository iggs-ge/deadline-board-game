# IGGS Deadline board game
Continue the existing React and TypeScript website built with Vite. Preserve the software development theme and established design.

## Game and content
- Read game_description.md alongside data/rules.json, roles.json, features.json and events.json. Check App.tsx, constants.ts and components/cards for matching examples and presentation.
- Flag disagreements in rules, scoring, card counts and player counts before changing game balance. Distinguish proposed rules from agreed rules.
- For gameplay changes, walk through a sample turn and check edge cases at two and six players. For website changes, check mobile and desktop layouts, keyboard navigation and readable card text.

## Development
Use npm ci when dependencies need restoring. Run npm run dev for local review and npm run build for a production build. Report what was verified. Avoid hand edits to dist or node_modules. Keep private keys out of client code and version control.
