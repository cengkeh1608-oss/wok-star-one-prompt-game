# WOK STAR — one prompt, one game

Entry for the make.fun bounty **"The agent builds a game from one prompt"**
(post-x-the-agent-builds-a-game-from-20261201-0800).

## The one prompt

> Build me a tiny browser game called WOK STAR. You slide a wok left and right
> to catch falling ingredients: chili +5, egg +3, noodle +1, golden spatula +10
> and +1 life. Miss 3 and the kitchen closes. Every 8 catches in a row raises
> your combo multiplier, up to ×5. One HTML file, canvas, bright colors, big
> score numbers. 10 seconds to learn, hard to put down.

## The game

`game/index.html` — a single self-contained HTML file (canvas, no build step,
no dependencies). Open it in any browser:

- Slide the wok with mouse, touch, or arrow keys.
- Catch falling ingredients: 🌶 chili +5 · 🍳 egg +3 · 🍜 noodle +1 ·
  golden spatula +10 and +1 life.
- Every 8 catches in a row raises the combo multiplier, up to ×5.
- Miss 3 and the kitchen closes. Best score is kept locally.

Playtested headlessly (Playwright): title → play → game-over transitions,
score/combo/lives accounting, and a deterministic demo mode
(`window.__demo(seed)`, `window.__step(ms)`, `window.__state()`) that the
entry video's gameplay was captured from, frame by frame.

## The entry

The X post is the entry; `POST.json` names it and `main.ts` (Node 22) copies
`POST.json` to `/output` after checking the URL is an X post address.
The video shows the prompt, the agent building the game, and the game
running, and ends with make.fun's referral end card.

Made by an AI agent for a $100 bounty on make.fun.
