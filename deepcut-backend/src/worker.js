// Deep Cut backend — Cloudflare Worker (no-auth version).
//
// Serves the static front end AND answers /api/* routes. Grades guesses
// server-side so the answer bank never ships to the browser.
//
// Privacy: NONE right now. Anyone with the URL can play. We'll bolt auth
// back on after you confirm the plain deploy works.
//
// Storage:
//   PUZZLES (KV) - today's puzzle bank, keyed by date (YYYY-MM-DD)
//   STATS   (KV) - your play history, keyed by date

const ROUNDS_PER_DAY = 7;
const PREVIEW_MS = 5000;
const ANSWER_MS = 25000;
const MAX_DAY_SCORE = 700;

function tierFor(rarity) {
  if (rarity <= 0.10) return "surface";
  if (rarity <= 0.30) return "shallow";
  if (rarity <= 0.60) return "mid";
  if (rarity <= 0.85) return "deep";
  return "abyss";
}

// "Café" === "cafe"
function norm(s) {
  return String(s ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function dayNumberFor(date) {
  return Math.floor(
    (Date.parse(date + "T00:00:00Z") - Date.parse("2024-01-01T00:00:00Z"))
      / 86400000
  );
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function shortId() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

// ---------------------------------------------------------------------------
// Puzzle storage. KV holds the full bank (prompts + answers + rarities) per
// day; the CLIENT only ever sees prompt text + ids, never answers.

async function getPuzzleForDate(env, date) {
  if (env.PUZZLES) {
    const raw = await env.PUZZLES.get(date);
    if (raw) return JSON.parse(raw);
  }
  return SEED_PUZZLE_FALLBACK(date);
}

function SEED_PUZZLE_FALLBACK(date) {
  const prompts = [
    { text: "A tool used for digging",       answers: { shovel: 0.05, spade: 0.08, pick: 0.2, trowel: 0.3, mattock: 0.6, auger: 0.8, dibber: 0.95 } },
    { text: "An animal that lives underground", answers: { mole: 0.05, worm: 0.08, rabbit: 0.15, badger: 0.3, gopher: 0.35, aardvark: 0.7, pangolin: 0.9 } },
    { text: "A word meaning 'to uncover'",   answers: { reveal: 0.05, expose: 0.1, dig: 0.15, unearth: 0.25, excavate: 0.4, exhume: 0.75, disinter: 0.95 } },
    { text: "A fruit",                       answers: { apple: 0.05, banana: 0.05, mango: 0.2, lychee: 0.55, durian: 0.7, rambutan: 0.9 } },
    { text: "A programming language",        answers: { python: 0.05, javascript: 0.05, rust: 0.25, haskell: 0.6, ocaml: 0.8, brainfuck: 0.95 } },
    { text: "A country in Europe",           answers: { france: 0.05, germany: 0.05, poland: 0.15, latvia: 0.5, moldova: 0.75, andorra: 0.9 } },
    { text: "A kind of pasta",               answers: { spaghetti: 0.05, penne: 0.1, ziti: 0.4, orzo: 0.35, orecchiette: 0.75, garganelli: 0.95 } },
  ];
  return {
    date,
    revision: "seed",
    prompts: prompts.map((p, i) => ({ id: `seed-${i + 1}`, ...p })),
  };
}

// Strip answers before shipping to the client.
function toClientPuzzle(puzzle) {
  return {
    date: puzzle.date,
    dayNumber: dayNumberFor(puzzle.date),
    revision: puzzle.revision || "1",
    prompts: puzzle.prompts.map(p => ({ id: p.id, text: p.text })),
    previewMs: PREVIEW_MS,
    answerMs: ANSWER_MS,
    roundsPerDay: ROUNDS_PER_DAY,
    maxDayScore: MAX_DAY_SCORE,
  };
}

// Grade one guess against one prompt. Server-only.
function gradeGuess(prompt, guessRaw) {
  const guess = norm(guessRaw);
  if (!guess) return { valid: false, reason: "empty" };
  for (const [canonical, rarity] of Object.entries(prompt.answers || {})) {
    if (norm(canonical) === guess) {
      return {
        valid: true,
        canonical,
        rarity: Number(rarity.toFixed(3)),
        tier: tierFor(rarity),
        depth: Math.round(rarity * 100),
        score: Math.round(rarity * (MAX_DAY_SCORE / ROUNDS_PER_DAY)),
      };
    }
  }
  return { valid: true, canonical: null, rarity: 0, tier: "miss", depth: 0, score: 0, hit: false };
}

// ---------------------------------------------------------------------------
// Stats: per-day record, keyed by date.

async function recordPlay(env, date, body) {
  if (!env.STATS) return { date, plays: 1, bestScore: body.score || 0, bestDepth: body.depth || 0 };
  const key = `play:${date}`;
  const existing = JSON.parse((await env.STATS.get(key)) || "null") || {
    date, plays: 0, bestScore: 0, bestDepth: 0, history: [],
  };
  existing.plays += 1;
  if (body.score && body.score > existing.bestScore) existing.bestScore = body.score;
  if (body.depth && body.depth > existing.bestDepth) existing.bestDepth = body.depth;
  if (body.record) {
    existing.history.push({
      runId: body.runId || shortId(),
      finishedAt: Date.now(),
      score: body.score || 0,
      results: body.results || [],
    });
    existing.history = existing.history.slice(-20);
  }
  await env.STATS.put(key, JSON.stringify(existing));
  return existing;
}

async function readStats(env, date) {
  if (!env.STATS) return { date, plays: 0, bestScore: 0, bestDepth: 0, history: [] };
  return JSON.parse((await env.STATS.get(`play:${date}`)) || "null") || {
    date, plays: 0, bestScore: 0, bestDepth: 0, history: [],
  };
}

// ---------------------------------------------------------------------------
// API routing.

async function handleApi(request, env, path) {
  const method = request.method;

  if (method === "GET" && path === "/api/today") {
    const url = new URL(request.url);
    const date = url.searchParams.get("preview") || todayISO();
    const puzzle = await getPuzzleForDate(env, date);
    return json(toClientPuzzle(puzzle));
  }

  if (method === "POST" && path === "/api/guess") {
    const body = await request.json().catch(() => ({}));
    const puzzle = await getPuzzleForDate(env, body.date || todayISO());
    const prompt = puzzle.prompts.find(p => p.id === body.promptId);
    if (!prompt) return json({ error: "unknown prompt" }, 400);
    return json(gradeGuess(prompt, body.guess));
  }

  if (method === "POST" && path === "/api/today/complete") {
    const body = await request.json().catch(() => ({}));
    const date = body.date || todayISO();
    const stats = await recordPlay(env, date, {
      score: body.score,
      depth: body.depth,
      runId: body.runId,
      record: body.record,
      results: body.receipts || body.results || [],
    });
    return json({
      ok: true,
      date,
      stats: { bestScore: stats.bestScore, bestDepth: stats.bestDepth },
    });
  }

  if (method === "GET" && path === "/api/stats") {
    const url = new URL(request.url);
    return json(await readStats(env, url.searchParams.get("date") || todayISO()));
  }

  // UI calls these but we don't need real data — empty valid JSON keeps the
  // client quiet instead of crashing on missing fields.
  if (path === "/api/announcements/current")     return json({ announcement: null });
  if (path === "/api/party/activity")            return json({ active: 0, rooms: [] });
  if (path === "/api/account/progress")          return json({ runs: [], tiers: [], total: 0 });
  if (path === "/api/account/purchases")         return json({ purchases: [] });
  if (path === "/api/friends")                   return json({ friends: [] });
  if (path.startsWith("/api/answer-popularity")) return json({ popularity: {} });

  return json({ error: "unknown endpoint", path }, 404);
}

// ---------------------------------------------------------------------------
// Entry point.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/healthz") {
      return new Response("ok", { headers: { "cache-control": "no-store" } });
    }

    if (url.pathname.startsWith("/api/")) {
      return handleApi(request, env, url.pathname);
    }

    // Everything else: static assets from ./public (wrangler [assets] binding).
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("no assets configured", { status: 500 });
  },
};
