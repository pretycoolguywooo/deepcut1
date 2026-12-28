// Deep Cut backend — Cloudflare Worker (no-auth version).
//
// Serves the static front end AND answers /api/* routes. Grades guesses
// server-side so the answer bank never ships to the browser.
//
// Privacy: NONE right now. Anyone with the URL can play. We'll bolt auth
// back on after you confirm the plain deploy works.
//
// Storage:
//   PUZZLES (KV) - daily puzzles keyed by date (YYYY-MM-DD)
//   STATS   (KV) - your play history, keyed by date
//   data/unlimited/bank.json - prompt bank, read from GitHub while running, so
//   new prompts go live without a redeploy. The copy bundled at deploy time is
//   only a fallback.

import BANK from "../data/unlimited/bank.json";

// GITHUB_BRANCH carries the folder too, so the address is repo/branch/data/...
function repoUrl(env, path) {
  const repo = env.GITHUB_REPO || "pretycoolguywooo/deepcut1";
  const branch = env.GITHUB_BRANCH || "main/deepcut-backend";
  return `https://raw.githubusercontent.com/${repo}/${branch}/${path}`;
}
const BANK_REFRESH_MS = 5 * 60 * 1000;

function indexBank(bank) {
  const prompts = bank.prompts || [];
  return { prompts, byId: new Map(prompts.map(p => [p.id, p])) };
}

let bankCache = indexBank(BANK);
let bankCheckedAt = 0;

async function loadBank(env) {
  if (Date.now() - bankCheckedAt < BANK_REFRESH_MS) return bankCache;
  try {
    const res = await fetch(repoUrl(env, "data/unlimited/bank.json"), { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!res.ok) throw new Error(`bank fetch ${res.status}`);
    const fresh = indexBank(await res.json());
    if (fresh.prompts.length) bankCache = fresh;
  } catch (err) {
    console.log("using the last good bank:", err.message);
  }
  bankCheckedAt = Date.now();
  return bankCache;
}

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

// The day rolls over at midnight New York time.
function todayISO() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

// FNV-1a, used to pick the same prompts for everyone on a given date.
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 0x01000193);
  }
  return h >>> 0;
}

// A hand-written data/daily/DATE.json in the repo, if there is one.
async function repoDaily(env, date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  try {
    const res = await fetch(repoUrl(env, `data/daily/${date}.json`), {
      cf: { cacheTtl: 60, cacheEverything: true },
    });
    if (!res.ok) return null;
    const puzzle = await res.json();
    return puzzle.prompts?.length ? puzzle : null;
  } catch {
    return null;
  }
}

async function bankDaily(env, date) {
  const bank = await loadBank(env);
  if (bank.prompts.length < ROUNDS_PER_DAY) return null;
  const prompts = bank.prompts
    .map(p => [hash(date + ":" + p.id), p])
    .sort((a, b) => a[0] - b[0])
    .slice(0, ROUNDS_PER_DAY)
    .map(x => x[1]);
  return { date, revision: "bank", prompts };
}

async function randomPrompts(env, n) {
  const pool = (await loadBank(env)).prompts.slice();
  const count = Math.min(n, pool.length);
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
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
// Puzzle storage. An uploaded KV puzzle wins; otherwise the day is picked from
// the bank and saved to KV so a redeploy can't change it mid-day.
// The CLIENT only ever sees prompt text + ids, never answers.

async function getPuzzleForDate(env, date) {
  if (env.PUZZLES) {
    const raw = await env.PUZZLES.get(date);
    if (raw) return JSON.parse(raw);
  }
  const written = await repoDaily(env, date);
  if (written) return written;
  const picked = await bankDaily(env, date);
  if (picked) {
    if (env.PUZZLES && date === todayISO()) {
      await env.PUZZLES.put(date, JSON.stringify(picked));
    }
    return picked;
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
// Live rarity. Every bank answer counts the different players who have given
// it: the more players, the lower its rarity. "only" is true while exactly one
// player has ever given that answer. A Durable Object per prompt keeps the
// counts exact when people answer at the same time.

const RARITY_HALF_LIFE = 20; // this many other players halves the rarity

export class AnswerCounts {
  constructor(state) {
    this.storage = state.storage;
  }

  async fetch(request) {
    const { answer, player } = await request.json();
    const seenKey = `seen:${answer}:${player}`;
    const countKey = `count:${answer}`;
    let count = (await this.storage.get(countKey)) || 0;
    const seen = await this.storage.get(seenKey);
    if (!seen) {
      count += 1;
      await this.storage.put({ [seenKey]: 1, [countKey]: count });
    }
    return Response.json({ count });
  }
}

// An anonymous id per player and prompt, so repeats by one person count once.
// The raw IP address is never stored.
async function playerId(request, promptId) {
  const who = request.headers.get("cf-connecting-ip") || "unknown";
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${promptId}|${who}`),
  );
  return [...new Uint8Array(bytes)].slice(0, 16)
    .map(b => b.toString(16).padStart(2, "0")).join("");
}

async function applyLiveRarity(request, env, prompt, result) {
  if (!env.COUNTS || !result.canonical) return result;
  const stub = env.COUNTS.get(env.COUNTS.idFromName(prompt.id + "|" + prompt.text));
  const res = await stub.fetch("https://counts/add", {
    method: "POST",
    body: JSON.stringify({
      answer: norm(result.canonical),
      player: await playerId(request, prompt.id),
    }),
  });
  const { count } = await res.json();
  const base = prompt.answers[result.canonical];
  const rarity = base * RARITY_HALF_LIFE / (RARITY_HALF_LIFE + count - 1);
  return {
    ...result,
    rarity: Number(rarity.toFixed(3)),
    tier: tierFor(rarity),
    depth: Math.round(rarity * 100),
    score: Math.round(rarity * (MAX_DAY_SCORE / ROUNDS_PER_DAY)),
    players: count,
    only: count === 1,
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

  if (method === "GET" && path === "/api/unlimited") {
    const prompts = await randomPrompts(env, ROUNDS_PER_DAY);
    return json({
      prompts: prompts.map(p => ({ id: p.id, text: p.text })),
      answerMs: ANSWER_MS,
    });
  }

  if (method === "POST" && path === "/api/guess") {
    const body = await request.json().catch(() => ({}));
    let prompt = body.mode === "unlimited" ? (await loadBank(env)).byId.get(body.promptId) : null;
    if (!prompt && body.mode !== "unlimited") {
      const puzzle = await getPuzzleForDate(env, body.date || todayISO());
      prompt = puzzle.prompts.find(p => p.id === body.promptId)
        || (await loadBank(env)).byId.get(body.promptId);
    }
    if (!prompt) return json({ error: "unknown prompt" }, 400);
    return json(await applyLiveRarity(request, env, prompt, gradeGuess(prompt, body.guess)));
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
