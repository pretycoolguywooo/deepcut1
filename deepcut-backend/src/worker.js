// Deep Cut backend — Cloudflare Worker.
//
// Puzzle source: your GitHub repo's data/daily/YYYY-MM-DD.json files.
// Read straight off GitHub raw, cached at Cloudflare's edge for 60s.
// To add a puzzle, Claude Duet (or you) commits a file and pushes. No KV, no
// wrangler-only steps, no API tokens for Duet to hold — git is the catalog.
//
// Storage summary:
//   Puzzles    → https://raw.githubusercontent.com/<repo>/<branch>/data/daily/<date>.json
//   Unlimited  → https://raw.githubusercontent.com/<repo>/<branch>/data/unlimited/index.json
//                (prompt list) plus data/unlimited/parts/part-NNN.json (their answers)
//   Play history → in-memory best-effort only (resets on worker eviction).
//     Add KV later if you want persistent stats — for now, the game plays fine.
//
// Everything's keyed on fetch + Cloudflare's cf.cacheTtl so subsequent hits
// in the same ~minute return from edge cache in a couple of ms.

const ROUNDS_PER_DAY = 7;
const PREVIEW_MS = 5000;
const ANSWER_MS = 25000;
const MAX_DAY_SCORE = 700;
const PUZZLE_CACHE_TTL = 60;    // seconds — long enough to be fast, short enough to see new commits quickly

// Tier names the client actually recognizes (from its chunk code). Any other
// string here gets treated as a bad response and the client shows
// "signal lost, resend" instead of accepting the guess.
function tierFor(rarity) {
  if (rarity <= 0.15) return "plankton";
  if (rarity <= 0.30) return "schooler";
  if (rarity <= 0.50) return "tooclever";
  if (rarity <= 0.70) return "rare";
  if (rarity <= 0.90) return "deepcut";
  return "krillion";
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
// GitHub fetch. Uses Cloudflare's cf.cacheTtl so the edge serves the second
// hit from cache without a round-trip to GitHub. 404 → null (we'll fall back).

async function fetchFromRepo(env, path) {
  const repo = env.GITHUB_REPO || "pretycoolguywooo/deepcut1";
  const branch = env.GITHUB_BRANCH || "main";
  // Everything in this repo lives under a deepcut-backend/ folder (because
  // the repo was `git init`'d one level above the project). PATH_PREFIX lets
  // the worker reach into it without baking that quirk into the branch var.
  const prefix = (env.GITHUB_PATH_PREFIX || "deepcut-backend/").replace(/^\/|\/$/g, "") + "/";
  const url = `https://raw.githubusercontent.com/${repo}/${branch}/${prefix}${path}`;
  const res = await fetch(url, {
    cf: { cacheTtl: PUZZLE_CACHE_TTL, cacheEverything: true },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`repo fetch ${res.status} for ${path}`);
  return await res.json();
}

// ---------------------------------------------------------------------------
// The prompt bank is split so no request has to parse all of it.
//   index.json          every prompt's id, text and part number (no answers)
//   parts/part-NNN.json the answers, a few dozen prompts per file
// Prompts picked from the index carry no answers; withAnswers() fetches the one
// part that holds a prompt, and only when something needs grading or revealing.

const INDEX_PATH = "data/unlimited/index.json";

// null if the index is missing or unreadable.
async function loadIndex(env) {
  return await fetchFromRepo(env, INDEX_PATH).catch(() => null);
}

async function findInBank(env, id) {
  const index = await loadIndex(env);
  return index?.prompts?.find(p => p.id === id) || null;
}

// Daily files and the seed puzzle already carry answers. null if the part
// can't be read, so callers never grade against an empty answer list.
async function withAnswers(env, prompt) {
  if (!prompt || prompt.answers) return prompt || null;
  const name = String(prompt.part).padStart(3, "0");
  const part = await fetchFromRepo(env, `data/unlimited/parts/part-${name}.json`).catch(() => null);
  return part?.prompts?.find(p => p.id === prompt.id) || null;
}

// ---------------------------------------------------------------------------
// Puzzle lookup. Tries: today's daily file → the unlimited bank's first 7 →
// a hard-coded seed. Game never 500s, even on a fresh repo.

async function getPuzzleForDate(env, date) {
  try {
    const daily = await fetchFromRepo(env, `data/daily/${date}.json`);
    if (daily) return daily;
  } catch (e) {
    console.warn("daily fetch failed:", e.message);
  }
  // No file for today → try pulling 7 from the unlimited bank deterministically.
  try {
    const bank = await fetchFromRepo(env, INDEX_PATH);
    if (bank && Array.isArray(bank.prompts) && bank.prompts.length >= 7) {
      const seed = dayNumberFor(date);
      const picked = pickDeterministic(bank.prompts, 7, seed);
      return { date, revision: `bank-${seed}`, prompts: picked };
    }
  } catch (e) {
    console.warn("bank fetch failed:", e.message);
  }
  return SEED_PUZZLE_FALLBACK(date);
}

// Deterministic pick: same date → same 7 prompts, so a mid-day cache miss
// doesn't give you a different puzzle than you started.
function pickDeterministic(arr, n, seed) {
  // xorshift-ish seeded shuffle
  let s = seed >>> 0 || 1;
  const rand = () => {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
    return ((s >>> 0) / 4294967296);
  };
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

function SEED_PUZZLE_FALLBACK(date) {
  const prompts = [
    { text: "A tool used for digging",          answers: { shovel: 0.05, spade: 0.08, pick: 0.2, trowel: 0.3, mattock: 0.6, auger: 0.8, dibber: 0.95 } },
    { text: "An animal that lives underground", answers: { mole: 0.05, worm: 0.08, rabbit: 0.15, badger: 0.3, gopher: 0.35, aardvark: 0.7, pangolin: 0.9 } },
    { text: "A word meaning 'to uncover'",      answers: { reveal: 0.05, expose: 0.1, dig: 0.15, unearth: 0.25, excavate: 0.4, exhume: 0.75, disinter: 0.95 } },
    { text: "A fruit",                          answers: { apple: 0.05, banana: 0.05, mango: 0.2, lychee: 0.55, durian: 0.7, rambutan: 0.9 } },
    { text: "A programming language",           answers: { python: 0.05, javascript: 0.05, rust: 0.25, haskell: 0.6, ocaml: 0.8, brainfuck: 0.95 } },
    { text: "A country in Europe",              answers: { france: 0.05, germany: 0.05, poland: 0.15, latvia: 0.5, moldova: 0.75, andorra: 0.9 } },
    { text: "A kind of pasta",                  answers: { spaghetti: 0.05, penne: 0.1, ziti: 0.4, orzo: 0.35, orecchiette: 0.75, garganelli: 0.95 } },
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

// Simple djb2-ish hash → 32-bit uint, used to seed deterministic picks from
// non-date dive ids (so the same id reloads the same puzzle).
function hashString(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return h >>> 0;
}

// Convert the internal grade shape (from gradeGuess) into the shape the
// scraped client expects from /api/submit and dive-submit endpoints:
//   { accepted, tier, answer, displayAnswer, score, quip?, receipt? }
function toSubmitResponse(graded) {
  // Fuzzy-match suggestion: don't accept it. Return a rejection with the
  // correction set so the client shows "Did you mean X?" — user hits Enter
  // to resubmit with the corrected spelling, which then lands on the exact
  // match branch and gets accepted.
  if (!graded.hit && graded.canonical === null && graded.suggestion) {
    return {
      accepted: false,
      tier: "miss",
      checkSpelling: true,
      correction: graded.suggestion,
      rejectionReason: "spelling",
      answer: null,
      displayAnswer: null,
      score: 0,
    };
  }
  if (!graded.hit && graded.canonical === null) {
    return {
      accepted: false,
      tier: "miss",
      rejectionReason: "not-on-list",
      answer: null,
      displayAnswer: null,
      score: 0,
    };
  }
  return {
    accepted: true,
    tier: graded.tier,
    answer: graded.canonical,
    displayAnswer: graded.canonical,
    score: graded.score,
    rarity: graded.rarity,
    depth: graded.depth,
  };
}

// Classic iterative Levenshtein distance. Used for typo-tolerant answer
// matching so "zurrich" still matches "zurich". Capped early when the length
// difference alone would exceed our tolerance.
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  if (Math.abs(m - n) > 3) return Infinity;
  let prev = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    const curr = [i];
    for (let j = 1; j <= n; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[n];
}

function gradeGuess(prompt, guessRaw) {
  const guess = norm(guessRaw);
  if (!guess) return { valid: false, reason: "empty" };

  // 1) Exact match on normalized form. "Café" → "cafe" → matches "cafe".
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

  // 2) Fuzzy match: accept a near-miss and tell the client what we corrected to.
  // Tolerance scales with word length — short words get 1 edit, longer get up
  // to 2. This catches typos but won't accept wildly wrong answers.
  const tolerance = guess.length <= 4 ? 1 : (guess.length <= 8 ? 2 : 3);
  let best = null, bestDist = Infinity;
  for (const [canonical, rarity] of Object.entries(prompt.answers || {})) {
    const c = norm(canonical);
    const d = levenshtein(guess, c);
    if (d < bestDist && d <= tolerance && d > 0) {
      bestDist = d;
      best = { canonical, rarity };
    }
  }
  // 2b) Suggest the fuzzy match but DON'T accept — let the player confirm
  // the spelling by hitting Enter on the suggested word.
  if (best) {
    return {
      valid: true,
      canonical: null,
      suggestion: best.canonical,
      rarity: 0,
      tier: "miss",
      depth: 0,
      score: 0,
      hit: false,
    };
  }

  // 3) No match within tolerance → miss.
  return { valid: true, canonical: null, rarity: 0, tier: "miss", depth: 0, score: 0, hit: false };
}

// ---------------------------------------------------------------------------
// Pack definitions. Each pack picks from the unlimited bank by keyword
// matching the prompt text — no separate pack files needed. Duet keeps
// growing the bank, packs stay fresh automatically.
//
// Add a pack by adding a slug + match terms. The client calls /api/packs/<slug>.

const PACKS = {
  geography: {
    name: "Geography",
    blurb: "Countries, capitals, mountains, rivers.",
    terms: ["countr", "capital", "city", "cities", "river", "mountain", "lake", "ocean", "sea ", "desert", "island", "continent", "european", "asian", "african", "american", "state"],
  },
  lexicon: {
    name: "Lexicon",
    blurb: "Words, synonyms, linguistic categories.",
    terms: ["word", "synonym", "antonym", "verb", "adjective", "adverb", "noun", "language", "alphabet", "writing system", "meaning"],
  },
  movies: {
    name: "Movies",
    blurb: "Films, directors, actors, franchises.",
    terms: ["movie", "film", "director", "actor", "actress", "franchise", "oscar", "academy", "disney", "pixar", "marvel", "hollywood"],
  },
  sports: {
    name: "Sports",
    blurb: "Teams, athletes, events, equipment.",
    terms: ["sport", "team", "athlete", "olympic", "football", "basketball", "baseball", "soccer", "tennis", "hockey", "golf", "boxing", "nba", "nfl", "mlb", "nhl"],
  },
  science: {
    name: "Science",
    blurb: "Elements, species, constants, everything STEM.",
    terms: ["element", "chemical", "species", "bone", "organ", "planet", "star", "constant", "mineral", "dinosaur", "cloud", "protein", "bird", "mammal", "insect", "mathemat", "algorithm", "programming"],
  },
  culture: {
    name: "Culture",
    blurb: "Food, drink, music, art, everyday life.",
    terms: ["food", "drink", "fruit", "vegetable", "pasta", "cheese", "cuisine", "music", "band", "song", "instrument", "art", "painter", "philosoph", "myth", "religion", "holiday"],
  },
};

function filterBankByTerms(bank, terms) {
  return bank.prompts.filter(p => {
    const t = (p.text || "").toLowerCase();
    return terms.some(term => t.includes(term));
  });
}

// ---------------------------------------------------------------------------
// API routing.

async function handleApi(request, env, path) {
  const method = request.method;
  const url = new URL(request.url);

  // ------- CORE GAMEPLAY ---------------------------------------------------

  if (method === "GET" && path === "/api/today") {
    const date = url.searchParams.get("preview") || todayISO();
    const puzzle = await getPuzzleForDate(env, date);
    return json(toClientPuzzle(puzzle));
  }

  if (method === "GET" && (path === "/api/unlimited" || path === "/api/unlimited/classic/today")) {
    // Fresh random pull per request — "play again" keeps giving new puzzles.
    const bank = await loadIndex(env);
    if (!bank || !bank.prompts || bank.prompts.length < 7) {
      return json(toClientPuzzle(SEED_PUZZLE_FALLBACK(todayISO())));
    }
    const seed = Math.floor(Math.random() * 1e9);
    const picked = pickDeterministic(bank.prompts, 7, seed);
    return json(toClientPuzzle({
      date: todayISO(),
      revision: `unlimited-${seed}`,
      prompts: picked,
    }));
  }

  if (method === "POST" && path === "/api/guess") {
    const body = await request.json().catch(() => ({}));
    const puzzle = await getPuzzleForDate(env, body.date || todayISO());
    const prompt = puzzle.prompts.find(p => p.id === (body.promptId || body.round));
    const full = await withAnswers(env, prompt);
    if (!full) return json({ error: "unknown prompt" }, 400);
    return json(gradeGuess(full, body.guess));
  }

  if (method === "POST" && path === "/api/today/complete") {
    const body = await request.json().catch(() => ({}));
    const score = Number(body.score || 0);
    return json({
      ok: true,
      date: todayISO(),
      betterThan: Math.min(0.99, score / 700),
      dist: [0.08, 0.14, 0.18, 0.2, 0.16, 0.1, 0.07, 0.04, 0.02, 0.01],
    });
  }

  if (method === "POST" && path === "/api/submit") {
    const body = await request.json().catch(() => ({}));
    const puzzle = await getPuzzleForDate(env, body.date || todayISO());
    let prompt = puzzle.prompts.find(p => p.id === (body.promptId || body.round));
    if (!prompt) prompt = await findInBank(env, body.promptId || body.round);
    prompt = await withAnswers(env, prompt);
    if (!prompt) return json({ accepted: false, rejectionReason: "unknown-prompt" });
    return json(toSubmitResponse(gradeGuess(prompt, body.answer || body.guess)));
  }

  if (method === "POST" && path === "/api/shuffle") {
    // Shape the client expects: { version, sources: [{ ref, ... }] }
    // Each source is a mini-game chunk the shuffle mode pulls from.
    const bank = await loadIndex(env);
    const prompts = (bank && bank.prompts) || SEED_PUZZLE_FALLBACK(todayISO()).prompts;
    const seed = Math.floor(Math.random() * 1e9);
    const picked = pickDeterministic(prompts, 7, seed);
    return json({
      version: `shuffle-${seed}`,
      sources: picked.map((p, i) => ({
        ref: p.id,
        text: p.text,
        round: i,
      })),
    });
  }

  // ------- UNLIMITED / CLASSIC / PACK dive-log endpoints -------------------
  // The scraped client treats each playable session as a "dive" with an id.
  // URL patterns we need to match:
  //   GET  /api/{kind}/{game}                    -> catalog of available dives
  //   GET  /api/{kind}/{game}/{diveId}           -> that dive's puzzle
  //   POST /api/{kind}/{game}/{diveId}/submit    -> grade one guess
  //   GET  /api/{kind}/{game}/{diveId}/reveal?round=N -> reveal top answers for round N
  //   POST /api/{kind}/{game}/{diveId}/complete  -> end-of-run; returns {betterThan, dist}
  //   Same shape for /api/archive/{diveId}/*
  //
  // Dive ids here = ISO dates (YYYY-MM-DD). Each date deterministically picks
  // 7 prompts from the bank, so a given diveId always plays the same puzzle.

  // Parse /api/<kind>/... by segments. Client uses several shapes:
  //   /api/unlimited                         (catalog)
  //   /api/unlimited/classic                 (catalog, with explicit game)
  //   /api/unlimited/<diveId>                (dive, no game slug)
  //   /api/unlimited/classic/<diveId>        (dive, with game)
  //   /api/unlimited/<diveId>/<action>       (action, no game slug)
  //   /api/unlimited/classic/<diveId>/<action>
  //   /api/archive[/diveId[/action]]
  const ACTIONS = new Set(["submit", "reveal", "complete"]);
  const diveSegs = path.split("/").filter(Boolean);
  const isDiveApi = diveSegs[0] === "api" && (diveSegs[1] === "unlimited" || diveSegs[1] === "archive");
  if (isDiveApi) {
    const kind = diveSegs[1];
    let game = "classic", diveId, action;
    if (kind === "archive") {
      diveId = diveSegs[2];
      action = diveSegs[3];
    } else {
      const after = diveSegs.slice(2); // everything past /api/unlimited
      if (after.length === 1) {
        // single segment: either game slug (catalog) or diveId (content)
        if (after[0] === "classic") game = "classic";
        else diveId = after[0];
      } else if (after.length === 2) {
        if (ACTIONS.has(after[1])) { diveId = after[0]; action = after[1]; }
        else { game = after[0]; diveId = after[1]; }
      } else if (after.length === 3) {
        game = after[0]; diveId = after[1]; action = after[2];
      }
    }

    // Resolve the puzzle for this dive id.
    //   - Date-format ids (archive mode): deterministic → same date always
    //     gives the same 7 prompts, so past days are replayable.
    //   - Non-date ids (unlimited mode): fresh random seed each call, so
    //     "replay" / navigating back to a dive gives a new puzzle instead
    //     of the same one. Submit works regardless because the submit
    //     handler falls back to the full bank when the dive puzzle doesn't
    //     have the prompt the client is asking about.
    async function puzzleForDive(id) {
      const bank = await loadIndex(env);
      const prompts = (bank && bank.prompts && bank.prompts.length >= 7)
        ? bank.prompts
        : SEED_PUZZLE_FALLBACK(todayISO()).prompts;
      const isDate = /^\d{4}-\d{2}-\d{2}$/.test(id || "");
      const date = isDate ? id : todayISO();
      const seed = isDate ? dayNumberFor(date) : Math.floor(Math.random() * 1e9);
      return {
        date,
        dayNumber: dayNumberFor(date),
        revision: `${kind}-${game}-${id || date}-${seed}`,
        prompts: pickDeterministic(prompts, 7, seed),
      };
    }

    // Catalog listing: /api/unlimited/classic (no diveId) → list available dives.
    // The client treats this response as BOTH a catalog AND the first puzzle,
    // so top-level puzzle fields (date/dayNumber/revision/prompts) ride along
    // with the dives[] list.
    // Dives are numbered 1..N (most recent first). Numeric ids keep the
    // client's URL params (`?game=1`) sensible and let "Dive #N" render right.
    if (method === "GET" && !diveId && !action && kind === "unlimited") {
      const today = todayISO();
      const defaultPuzzle = await puzzleForDive("1");
      const dives = [];
      for (let i = 0; i < 30; i++) {
        const n = i + 1;                          // dive number: 1 is today
        const d = new Date();
        d.setUTCDate(d.getUTCDate() - i);
        const date = d.toISOString().slice(0, 10);
        dives.push({
          id: String(n),                          // numeric id string
          number: n,
          date,
          dayNumber: dayNumberFor(date),
          label: `Dive #${n}`,
          available: true,
          played: false,
        });
      }
      return json({
        kind,
        game,
        dives,
        apiBase: `/api/${kind}/${game}`,
        current: "1",                             // tell the client which dive is "current"
        date: defaultPuzzle.date,
        dayNumber: defaultPuzzle.dayNumber,
        revision: defaultPuzzle.revision,
        prompts: defaultPuzzle.prompts.map(p => ({ id: p.id, text: p.text })),
        previewMs: PREVIEW_MS,
        answerMs: ANSWER_MS,
        roundsPerDay: ROUNDS_PER_DAY,
        maxDayScore: MAX_DAY_SCORE,
      });
    }

    // Dive content: /api/unlimited/classic/<diveId> or /api/archive/<id>
    if (method === "GET" && diveId && !action) {
      const puzzle = await puzzleForDive(diveId);
      return json(toClientPuzzle(puzzle));
    }

    // Submit: /api/unlimited/classic/<diveId>/submit
    if (method === "POST" && action === "submit") {
      const body = await request.json().catch(() => ({}));
      const puzzle = await puzzleForDive(diveId || body.date);
      let prompt = puzzle.prompts.find(p => p.id === (body.promptId || body.round));
      // Fall back to the full bank: the client may be using its own dive-id
      // numbering that doesn't line up with the seed we used to pick prompts.
      // Prompt ids in the bank are globally unique, so look it up directly.
      if (!prompt) prompt = await findInBank(env, body.promptId || body.round);
      prompt = await withAnswers(env, prompt);
      if (!prompt) return json({ accepted: false, rejectionReason: "unknown-prompt" });
      return json(toSubmitResponse(gradeGuess(prompt, body.answer || body.guess)));
    }

    // Reveal: /api/unlimited/classic/<diveId>/reveal?round=N[&promptId=X]
    if (method === "GET" && action === "reveal") {
      const round = Number(url.searchParams.get("round") || 0);
      const promptIdParam = url.searchParams.get("promptId");
      const puzzle = await puzzleForDive(diveId);
      let prompt = promptIdParam
        ? puzzle.prompts.find(p => p.id === promptIdParam)
        : puzzle.prompts[round];
      if (!prompt && promptIdParam) prompt = await findInBank(env, promptIdParam);
      prompt = await withAnswers(env, prompt);
      if (!prompt) return json({ error: "unknown round" }, 400);
      const answers = Object.entries(prompt.answers || {})
        .sort((a, b) => a[1] - b[1])
        .slice(0, 20)
        .map(([text, rarity]) => ({
          text,
          rarity: Number(rarity.toFixed(3)),
          tier: tierFor(rarity),
          score: Math.round(rarity * 100),
        }));
      return json({ round, text: prompt.text, answers });
    }

    // Complete: /api/unlimited/classic/<diveId>/complete
    if (method === "POST" && action === "complete") {
      const body = await request.json().catch(() => ({}));
      const score = Number(body.score || 0);
      // betterThan: pretend score; dist: fake score distribution (10 buckets)
      // the client validates both are finite numbers, that's all.
      return json({
        ok: true,
        betterThan: Math.min(0.99, score / 700),
        dist: [0.08, 0.14, 0.18, 0.2, 0.16, 0.1, 0.07, 0.04, 0.02, 0.01],
      });
    }
  }

  // ------- ARCHIVE (past puzzles) -----------------------------------------

  if (method === "GET" && path === "/api/archive") {
    // Lists the last 60 days. Each entry is a day the client can jump to
    // via /api/today?preview=<date>. Deterministic picks mean same date =
    // same 7 prompts, so this doubles as a replayable archive.
    const today = new Date();
    const items = [];
    for (let i = 0; i < 60; i++) {
      const d = new Date(today);
      d.setUTCDate(d.getUTCDate() - i);
      const date = d.toISOString().slice(0, 10);
      items.push({
        date,
        dayNumber: dayNumberFor(date),
        label: date,
        available: true,
      });
    }
    return json({ items, total: items.length });
  }

  // ------- THEMED PACKS ---------------------------------------------------

  if (method === "GET" && path === "/api/packs") {
    // List every pack with how many prompts it currently has in the bank.
    const bank = (await loadIndex(env)) || { prompts: [] };
    const list = Object.entries(PACKS).map(([slug, pack]) => ({
      slug,
      name: pack.name,
      blurb: pack.blurb,
      promptCount: filterBankByTerms(bank, pack.terms).length,
      unlocked: true,   // every pack is free in this private build
    }));
    return json({ packs: list });
  }

  // ------- PACK DIVE endpoints (geography/lexicon/movies/sports/etc.) ------
  // Full catalog/dive/submit/reveal/complete surface, same as unlimited but
  // the bank is pre-filtered to the pack's theme (keyword-matched prompt text).
  //   GET  /api/packs/<slug>                          -> catalog + default puzzle
  //   GET  /api/packs/<slug>/<diveId>                 -> that dive's puzzle
  //   POST /api/packs/<slug>/<diveId>/submit          -> grade one guess
  //   GET  /api/packs/<slug>/<diveId>/reveal?round=N  -> reveal top answers
  //   POST /api/packs/<slug>/<diveId>/complete        -> end-of-run
  //   POST /api/packs/<slug>/unlock                   -> ack (already unlocked)

  // Parse /api/packs/... by segments, same way we handle unlimited. Shapes:
  //   /api/packs/<slug>                      -> catalog
  //   /api/packs/<slug>/<diveId>             -> dive content
  //   /api/packs/<slug>/<diveId>/<action>    -> action (submit/reveal/complete)
  //   /api/packs/<slug>/unlock               -> unlock ack
  const PACK_ACTIONS = new Set(["submit", "reveal", "complete", "unlock"]);
  const packSegs = path.split("/").filter(Boolean);
  const isPackApi = packSegs[0] === "api" && packSegs[1] === "packs" && packSegs[2];
  if (isPackApi) {
    const slug = packSegs[2];
    let diveIdPart, action;
    const packAfter = packSegs.slice(3);
    if (packAfter.length === 1) {
      // either /<diveId> or /<action> (like unlock)
      if (PACK_ACTIONS.has(packAfter[0])) action = packAfter[0];
      else diveIdPart = packAfter[0];
    } else if (packAfter.length === 2) {
      diveIdPart = packAfter[0];
      action = packAfter[1];
    }

    const pack = PACKS[slug];
    if (!pack) return json({ error: "unknown pack" }, 404);

    // Unlock is a no-op (every pack is free in this private build).
    if (method === "POST" && action === "unlock") {
      return json({ ok: true, slug, unlocked: true });
    }

    // Resolve a puzzle for this pack's bank (pre-filtered to theme).
    // Same rules as unlimited: dates are deterministic (archive-style),
    // non-date ids randomize each call for fresh replays.
    async function packPuzzleForDive(id) {
      const bank = (await loadIndex(env)) || { prompts: [] };
      let pool = filterBankByTerms(bank, pack.terms);
      if (pool.length < 7) {
        pool = pool.concat(bank.prompts || []);
      }
      if (pool.length < 7) pool = SEED_PUZZLE_FALLBACK(todayISO()).prompts;
      const isDate = /^\d{4}-\d{2}-\d{2}$/.test(id || "");
      const date = isDate ? id : todayISO();
      const seed = isDate ? dayNumberFor(date) : Math.floor(Math.random() * 1e9);
      return {
        date,
        dayNumber: dayNumberFor(date),
        revision: `pack-${slug}-${id || date}-${seed}`,
        prompts: pickDeterministic(pool, 7, seed),
      };
    }

    // Catalog (no diveId): list dives + inline default puzzle. Numbered 1..N.
    if (method === "GET" && !diveIdPart) {
      const defaultPuzzle = await packPuzzleForDive("1");
      const dives = [];
      for (let i = 0; i < 30; i++) {
        const n = i + 1;
        const d = new Date();
        d.setUTCDate(d.getUTCDate() - i);
        const date = d.toISOString().slice(0, 10);
        dives.push({
          id: String(n),
          number: n,
          date,
          dayNumber: dayNumberFor(date),
          label: `${pack.name} #${n}`,
          available: true,
          played: false,
        });
      }
      return json({
        kind: "packs",
        game: slug,
        pack: { slug, name: pack.name, blurb: pack.blurb, unlocked: true },
        dives,
        apiBase: `/api/packs/${slug}`,
        current: "1",
        date: defaultPuzzle.date,
        dayNumber: defaultPuzzle.dayNumber,
        revision: defaultPuzzle.revision,
        prompts: defaultPuzzle.prompts.map(p => ({ id: p.id, text: p.text })),
        previewMs: PREVIEW_MS,
        answerMs: ANSWER_MS,
        roundsPerDay: ROUNDS_PER_DAY,
        maxDayScore: MAX_DAY_SCORE,
      });
    }

    // Dive content
    if (method === "GET" && diveIdPart && !action) {
      return json(toClientPuzzle(await packPuzzleForDive(diveIdPart)));
    }

    // Submit a guess
    if (method === "POST" && action === "submit") {
      const body = await request.json().catch(() => ({}));
      const puzzle = await packPuzzleForDive(diveIdPart || body.date);
      let prompt = puzzle.prompts.find(p => p.id === (body.promptId || body.round));
      if (!prompt) prompt = await findInBank(env, body.promptId || body.round);
      prompt = await withAnswers(env, prompt);
      if (!prompt) return json({ accepted: false, rejectionReason: "unknown-prompt" });
      return json(toSubmitResponse(gradeGuess(prompt, body.answer || body.guess)));
    }

    // Reveal round answers. The round can refer to a prompt in a dive-specific
    // puzzle, or via a promptId query param when the client wants a direct lookup.
    if (method === "GET" && action === "reveal") {
      const round = Number(url.searchParams.get("round") || 0);
      const promptIdParam = url.searchParams.get("promptId");
      const puzzle = await packPuzzleForDive(diveIdPart);
      let prompt = promptIdParam
        ? puzzle.prompts.find(p => p.id === promptIdParam)
        : puzzle.prompts[round];
      if (!prompt && promptIdParam) prompt = await findInBank(env, promptIdParam);
      prompt = await withAnswers(env, prompt);
      if (!prompt) return json({ error: "unknown round" }, 400);
      const answers = Object.entries(prompt.answers || {})
        .sort((a, b) => a[1] - b[1])
        .slice(0, 20)
        .map(([text, rarity]) => ({
          text,
          rarity: Number(rarity.toFixed(3)),
          tier: tierFor(rarity),
          score: Math.round(rarity * 100),
        }));
      return json({ round, text: prompt.text, answers });
    }

    // Complete a run
    if (method === "POST" && action === "complete") {
      const body = await request.json().catch(() => ({}));
      const score = Number(body.score || 0);
      return json({
        ok: true,
        betterThan: Math.min(0.99, score / 700),
        dist: [0.08, 0.14, 0.18, 0.2, 0.16, 0.1, 0.07, 0.04, 0.02, 0.01],
      });
    }
  }

  if (method === "POST" && path === "/api/unlock") {
    return json({ ok: true, unlocked: true });
  }

  // ------- STATS / ACCOUNT (per-day, no persistence yet — stubs) -----------

  if (method === "GET" && path === "/api/stats") {
    return json({ date: todayISO(), plays: 0, bestScore: 0, bestDepth: 0, history: [] });
  }

  if (method === "GET" && path === "/api/account/progress") {
    return json({ runs: [], tiers: [], total: 0, streak: 0, played: 0 });
  }

  if (method === "GET" && path === "/api/account/purchases") {
    return json({ purchases: [] });
  }

  if (method === "POST" && path === "/api/restore") {
    return json({ ok: true, restored: [] });
  }

  // ------- SOCIAL / ANNOUNCEMENTS (stubs for single-player) ----------------

  if (path === "/api/announcements/current")     return json({ announcement: null });
  if (method === "POST" && path === "/api/announcements/vote") return json({ ok: true });
  if (path === "/api/friends")                   return json({ friends: [] });
  if (path.startsWith("/api/answer-popularity")) return json({ popularity: {} });
  if (method === "POST" && path === "/api/feedback") return json({ ok: true });
  if (method === "POST" && path === "/api/suggest")  return json({ ok: true });

  // ------- PARTY MODE (single-player: all empty) --------------------------
  if (path === "/api/party/activity") return json({ active: 0, rooms: [] });
  if (path === "/api/party/rooms")    return json({ rooms: [] });
  if (path === "/api/party/token")    return json({ token: null });
  if (path.startsWith("/api/party/")) return json({ ok: true });

  return json({ error: "unknown endpoint", path }, 404);
}

// ---------------------------------------------------------------------------
// A floating "RESTART RUN" button we inject into the unlimited pages only.
// Injected into <head> as a script because React remounts <body> on load and
// wipes anything added there directly. The script mounts the button to
// document.documentElement (outside React's root) and a MutationObserver
// re-adds it if something removes it.
const RESTART_SNIPPET = `
<style>
  #dc-restart-btn{
    position:fixed!important;bottom:20px!important;right:20px!important;
    z-index:2147483647!important;
    padding:12px 20px!important;
    background:#ff2b6d!important;color:#0a0b14!important;
    border:2px solid #ff2b6d!important;border-radius:0!important;
    cursor:pointer!important;
    font-family:'VT323','Courier New',ui-monospace,monospace!important;
    letter-spacing:3px!important;
    font-size:18px!important;font-weight:400!important;
    line-height:1!important;text-transform:uppercase!important;
    box-shadow:0 0 0 2px #0a0b14,0 0 0 4px #ff2b6d,0 4px 16px rgba(255,43,109,.4)!important;
    display:block!important;visibility:visible!important;opacity:1!important;
    transition:transform .08s ease,background .15s ease!important;
    image-rendering:pixelated!important;
  }
  #dc-restart-btn:hover{background:#ff507f!important;border-color:#ff507f!important}
  #dc-restart-btn:active{transform:translateY(2px)!important}
</style>
<script>
(function(){
  // 1) Kill any stale service worker from the scraped site that may be
  // intercepting fetches with cached HTML and bypassing this worker.
  try{
    if('serviceWorker' in navigator){
      navigator.serviceWorker.getRegistrations().then(function(regs){
        if(regs.length){
          Promise.all(regs.map(function(r){return r.unregister();})).then(function(){
            if('caches' in window){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}
            if(!sessionStorage.getItem('dc-sw-killed')){
              sessionStorage.setItem('dc-sw-killed','1');
              location.reload();
            }
          });
        }
      });
    }
  }catch(e){}

  // 2) Mount the restart button, scoped to unlimited pages only.
  if(!/^\\/unlimited(\\/|$)/.test(location.pathname))return;
  function mount(){
    if(document.getElementById('dc-restart-btn'))return;
    var b=document.createElement('button');
    b.id='dc-restart-btn';
    b.type='button';
    b.title='Clear this run and start a fresh dive';
    b.textContent='\\u25b6 RESTART';
    b.addEventListener('click',function(){
      if(!confirm('Restart this dive with a fresh set of prompts?'))return;
      try{
        // Keep ONLY these settings — nuke everything else so no stale run state survives.
        var KEEP=/contrast|volume|sound|mute|theme|setting|preference|consent/i;
        var toKill=[];
        for(var i=0;i<localStorage.length;i++){
          var k=localStorage.key(i);
          if(!KEEP.test(k))toKill.push(k);
        }
        toKill.forEach(function(k){localStorage.removeItem(k);});
        sessionStorage.clear();
        // Nuke all cookies for this host too — the client might use them for session state.
        document.cookie.split(';').forEach(function(c){
          var n=c.split('=')[0].trim();
          if(n)document.cookie=n+'=;expires=Thu,01 Jan 1970 00:00:00 GMT;path=/';
        });
      }catch(e){}
      // Force a hard-reload with cache-bust so we actually hit the server fresh.
      var u=new URL(location.origin+location.pathname);
      u.searchParams.set('_fresh',Date.now());
      location.replace(u.toString());
    });
    (document.documentElement||document.body).appendChild(b);
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',mount);}else{mount();}
  try{
    new MutationObserver(function(){
      if(!document.getElementById('dc-restart-btn'))mount();
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
</script>
`;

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

    if (!env.ASSETS) return new Response("no assets configured", { status: 500 });

    const assetResp = await env.ASSETS.fetch(request);

    // Inject on EVERY HTML page: the snippet both kills any stale service
    // worker (which was serving cached HTML and bypassing this worker) and
    // mounts the RESTART RUN button when the page is /unlimited/*. The
    // client-side script scopes the button; the SW killer always runs.
    const contentType = assetResp.headers.get("content-type") || "";
    const looksHtml = contentType.includes("text/html")
      || url.pathname.endsWith("/")
      || url.pathname.endsWith(".html")
      || !/\.[a-z0-9]{1,5}$/i.test(url.pathname);
    if (looksHtml && assetResp.ok) {
      const html = await assetResp.text();
      if (html.includes("</head>") || /<html[^>]*>/i.test(html)) {
        const injected = html.includes("</head>")
          ? html.replace("</head>", RESTART_SNIPPET + "</head>")
          : html.replace(/(<html[^>]*>)/i, "$1<head>" + RESTART_SNIPPET + "</head>");
        const headers = new Headers(assetResp.headers);
        headers.set("content-type", "text/html; charset=utf-8");
        headers.set("cache-control", "no-store");  // don't let the browser cache stale injected HTML
        headers.delete("content-length");
        headers.delete("content-encoding");
        return new Response(injected, { status: assetResp.status, headers });
      }
    }
    return assetResp;
  },
};
