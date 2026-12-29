# Deep Cut — backend

Daily word game backend on Cloudflare Workers. Static front end from `./public`,
game logic in `./src/worker.js`, puzzle bank + play history in Cloudflare KV.

> **No auth right now.** Anyone with the URL can play. Fine for the first
> deploy. We'll add private access back after you confirm it runs.

## Project layout

```
deepcut-backend/
├─ src/worker.js        # the whole backend
├─ public/              # static front end (served as-is)
├─ data/
│  └─ example-puzzle.json
├─ wrangler.toml        # Cloudflare deploy config
├─ deploy.bat           # one-click deploy
├─ upload-puzzle.bat    # push a puzzle JSON into KV
└─ README.md
```

## First-time setup (do once)

1. **Install Wrangler** — `npm install -g wrangler`, then `wrangler login`.
2. **Create the two KV namespaces** and paste their ids into `wrangler.toml`:
   ```
   wrangler kv namespace create PUZZLES
   wrangler kv namespace create STATS
   ```
3. **Deploy** — double-click `deploy.bat`, or run `wrangler deploy`.

Your URL: `https://deepcut1.randomthingsthatarecool.dev/`

## Daily puzzle flow

1. Edit `data/YYYY-MM-DD.json` (copy `example-puzzle.json`).
2. `upload-puzzle.bat data\2026-12-28.json`
3. On that date, `/api/today` serves it automatically.

If no puzzle is uploaded for today, a bundled seed puzzle serves instead so
the game never 500s.

## API

| Method | Path                       | Does |
|--------|----------------------------|------|
| GET    | `/api/today`               | Today's prompts. **Never includes answers.** |
| GET    | `/api/today?preview=DATE`  | Any date's prompts. |
| POST   | `/api/guess`               | Grade one guess. Body: `{promptId, guess, date?}`. |
| POST   | `/api/today/complete`      | End-of-run submission. |
| GET    | `/api/stats?date=YYYY-MM-DD` | Your play history for a day. |
| GET    | `/healthz`                 | Returns `ok`. |

## Local dev

```
wrangler dev
```

Opens `http://127.0.0.1:8787`.

## What the server never ships

- The answer bank (lives only in KV + your puzzle JSON files)
- Your play history (stored in KV, read on demand)

## Prompt bank

The worker reads the bank from the `main` branch on GitHub and refreshes it
every minute or so, so new prompts need no redeploy. The repo must stay public
for this.

It is split into small files under `data/unlimited/`, so a request never has to
read the whole bank:

- `index.json`: every prompt's `id`, `text` and `part` number, without answers.
- `parts/part-001.json` and up: the prompts with their answers, about 25 per file.

To add a prompt, put it (`id`, `text`, `answers`) at the end of the newest part
file, or start the next part once that one has 25, and add its `id`, `text` and
`part` to the end of `index.json`. To add answers, edit only the part file that
`index.json` names. Don't move or reorder prompts, because the daily picks
depend on the order in `index.json`.
