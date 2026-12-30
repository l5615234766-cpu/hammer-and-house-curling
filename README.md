# Hammer & House

An original, self-contained curling game for desktop browsers. No build step,
no dependencies, no network requests — open `game/index.html` and play.

## How to play

- **Drag** on the sheet to aim (direction) and set weight (distance), release to deliver.
- Or keyboard: ←/→ aim, ↑/↓ weight, Q/E choose curl direction, Space to throw.
- **Hold S** (or the Sweep button) while your stone slides to sweep: it travels
  farther and curls less.
- 4 stones each per end, 3 ends against an AI rival that draws, guards, and
  takes out your shot stone. Only the team closest to the button scores, one
  point per stone nearer than the rival's best. The team that didn't score
  throws first next end.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS in one file, works offline)
- `main.ts` — entry-point note for tooling that expects one
- `screenshots/` — gameplay screenshots (to be captured before submission)
