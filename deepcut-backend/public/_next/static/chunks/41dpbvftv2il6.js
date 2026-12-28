(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  110552,
  125082,
  (e) => {
    "use strict";
    let t = ["mobile", "tablet", "desktop", "unknown"];
    var n = e.i(637812),
      r = e.i(355067),
      s = e.i(898284);
    async function a(e, t = "calibration") {
      let n = await fetch(`/api/${t}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(e),
          signal: AbortSignal.timeout(15e3),
        }),
        r = await n.json();
      if (!n.ok) throw Error(r.error ?? "The test is unavailable right now.");
      return r;
    }
    e.s(
      [
        "dailyContext",
        0,
        function (e = !1, a = "calibration") {
          var i;
          let l,
            d,
            o = (0, n.loadStats)(),
            u = (0, s.etDateString)(),
            c = o.history[u];
          return c || e
            ? {
                ...("answer-count" === a
                  ? {
                      playedGameKeys: [
                        ...Object.keys((0, n.loadArchiveDone)()).map(
                          (e) => `archive:${e}`,
                        ),
                        ...r.CLIENT_PACKS.flatMap((e) =>
                          Object.keys((0, n.loadPackDone)(e.id)).map(
                            (t) => `${e.id}:${t}`,
                          ),
                        ),
                      ].slice(0, 3e3),
                    }
                  : {}),
                dailyDate: u,
                dailyScore: c?.score ?? 0,
                dailyImported: c?.imported ?? !c,
                playedDailyDates: Object.keys(o.history).filter((e) => e <= u),
                device:
                  ((i = {
                    type: (function (e, t = "", n = 0) {
                      return /iPad|Tablet|PlayBook|Silk/i.test(e) ||
                        ("MacIntel" === t && n > 1)
                        ? "tablet"
                        : /Android/i.test(e)
                          ? /Mobile/i.test(e)
                            ? "mobile"
                            : "tablet"
                          : /iPhone|iPod|Windows Phone|IEMobile|Mobi/i.test(e)
                            ? "mobile"
                            : /Windows|Macintosh|Mac OS|Linux|CrOS/i.test(e)
                              ? "desktop"
                              : "unknown";
                    })(
                      navigator.userAgent,
                      navigator.platform,
                      navigator.maxTouchPoints,
                    ),
                    screenWidth: window.screen.width,
                    viewportWidth: window.innerWidth,
                  }),
                  (l = i),
                  (d = (e) =>
                    "number" == typeof e &&
                    Number.isInteger(e) &&
                    e > 0 &&
                    e <= 32768
                      ? e
                      : null),
                  {
                    type: t.includes(l.type) ? l.type : "unknown",
                    screenWidth: d(l.screenWidth),
                    viewportWidth: d(l.viewportWidth),
                  }),
              }
            : null;
        },
        "request",
        0,
        a,
      ],
      110552,
    );
    var i = e.i(271645);
    e.s(
      [
        "useCollectionWindow",
        0,
        function () {
          let [e, t] = (0, i.useState)(!1),
            [n, r] = (0, i.useState)(!1),
            [s, a] = (0, i.useState)(!0),
            l = (0, i.useRef)(!0),
            d = (0, i.useRef)(null),
            o = (0, i.useCallback)((e) => {
              ((d.current =
                null == e.closesAt
                  ? null
                  : performance.now() +
                    e.closesAt -
                    (e.serverNow ?? Date.now())),
                void 0 !== e.deviceEligible &&
                  ((l.current = e.deviceEligible), a(e.deviceEligible)),
                t(!0 === e.accepting && l.current),
                r(!0));
            }, []);
          return (
            (0, i.useEffect)(() => {
              let e = () => {
                  null !== d.current && performance.now() >= d.current && t(!1);
                },
                n = setInterval(e, 1e3);
              return (
                document.addEventListener("visibilitychange", e),
                () => {
                  (clearInterval(n),
                    document.removeEventListener("visibilitychange", e));
                }
              );
            }, []),
            { accepting: e, checked: n, deviceEligible: s, syncWindow: o }
          );
        },
      ],
      125082,
    );
  },
  415382,
  (e) => {
    "use strict";
    var t = e.i(843476),
      n = e.i(271645),
      r = e.i(637812),
      s = e.i(139233);
    let a = [1, 2, 3, 4, 5],
      i = (e) => `krillion-feedback:${e}`,
      l = new Set();
    function d(e) {
      return (
        l.add(e),
        window.addEventListener("storage", e),
        () => {
          (l.delete(e), window.removeEventListener("storage", e));
        }
      );
    }
    let o = () => null;
    e.s([
      "default",
      0,
      function ({
        game: e,
        score: u,
        prompt: c = "how was that dive? 1 = meh · 5 = great",
        scaleLabels: p,
        notesPlaceholder: f = "the third prompt was way too narrow…",
        preview: h = !1,
      }) {
        let m = (0, n.useId)(),
          w = (function (e) {
            if (!e) return null;
            try {
              let t = JSON.parse(e);
              return "number" == typeof t.rating
                ? { rating: t.rating, noted: !!t.noted }
                : null;
            } catch {
              return null;
            }
          })(
            (0, n.useSyncExternalStore)(
              d,
              () =>
                h
                  ? null
                  : (function (e) {
                      try {
                        return window.localStorage.getItem(i(e));
                      } catch {
                        return null;
                      }
                    })(e),
              o,
            ),
          ),
          [g, v] = (0, n.useState)(null),
          y = h ? g : w,
          [b, x] = (0, n.useState)(null),
          [E, A] = (0, n.useState)(""),
          [k, S] = (0, n.useState)("idle"),
          N = b ?? y?.rating ?? null,
          j = y?.noted ?? !1;
        function I(t) {
          if (h) v(t);
          else {
            try {
              window.localStorage.setItem(i(e), JSON.stringify(t));
            } catch {}
            l.forEach((e) => e());
          }
        }
        async function R(t, n) {
          if (h) return !0;
          try {
            let s = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  playerId: (0, r.getPlayerId)(),
                  game: e,
                  rating: t,
                  score: u,
                  ...(n ? { notes: n } : {}),
                }),
              }),
              a = await s.json();
            return !!a.ok || "throttled" === a.reason;
          } catch {
            return !1;
          }
        }
        async function D(t) {
          "sending" === k ||
            j ||
            (x(t),
            S("sending"),
            (await R(t))
              ? (h ||
                  (0, s.track)("game_rated", {
                    rating: t,
                    mode: e.split(":")[0],
                  }),
                I({ rating: t, noted: !1 }),
                S("idle"))
              : S("error"));
        }
        async function C(t) {
          t.preventDefault();
          let n = E.trim();
          null === N ||
            n.length < 2 ||
            "sending" === k ||
            (S("sending"),
            (await R(N, n))
              ? (h ||
                  (0, s.track)("game_feedback_noted", {
                    rating: N,
                    mode: e.split(":")[0],
                  }),
                I({ rating: N, noted: !0 }),
                S("idle"))
              : S("error"));
        }
        return (0, t.jsxs)("div", {
          className: "flex flex-col gap-1.5",
          children: [
            (0, t.jsx)("p", {
              id: `${m}-rating-label`,
              className:
                "font-mono-ui text-[12px] tracking-[0.12em] uppercase text-drift/60",
              children: j
                ? h
                  ? "preview only — nothing was sent."
                  : "logged — thanks for the note."
                : c,
            }),
            (0, t.jsxs)("div", {
              className: "feedback-scale",
              children: [
                (0, t.jsx)("div", {
                  role: "radiogroup",
                  "aria-labelledby": `${m}-rating-label`,
                  className: "flex items-center gap-2",
                  children: a.map((e) =>
                    (0, t.jsx)(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": N === e,
                        "aria-label": `${e} out of 5`,
                        disabled: j || "sending" === k,
                        onClick: () => D(e),
                        className:
                          "font-mono-ui text-[14px] tabular-nums min-w-9 h-9 border border-drift/40 text-drift hover:text-lumen-cyan hover:border-lumen-cyan aria-checked:text-lumen-cyan aria-checked:border-lumen-cyan aria-checked:bg-lumen-cyan/10 disabled:cursor-default disabled:hover:text-drift disabled:hover:border-drift/40 aria-checked:disabled:text-lumen-cyan aria-checked:disabled:border-lumen-cyan",
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
                p &&
                  (0, t.jsxs)("div", {
                    className: "feedback-scale-labels",
                    children: [
                      (0, t.jsx)("span", { children: p[0] }),
                      (0, t.jsx)("span", { children: p[1] }),
                    ],
                  }),
              ],
            }),
            null !== N &&
              !j &&
              (0, t.jsxs)("form", {
                onSubmit: C,
                className: "flex flex-col gap-1.5",
                children: [
                  (0, t.jsx)("label", {
                    htmlFor: `${m}-notes`,
                    className:
                      "font-mono-ui text-[12px] tracking-[0.12em] uppercase text-drift/60",
                    children: "any notes? what worked, what didn't",
                  }),
                  (0, t.jsxs)("div", {
                    className: "flex items-baseline gap-3 max-w-sm",
                    children: [
                      (0, t.jsx)("input", {
                        id: `${m}-notes`,
                        value: E,
                        onChange: (e) => {
                          (A(e.target.value), "error" === k && S("idle"));
                        },
                        maxLength: 500,
                        placeholder: f,
                        className:
                          "flex-1 min-w-0 bg-transparent border-b border-drift/40 focus:border-lumen-cyan outline-none font-mono-ui text-[13px] text-foam placeholder:text-drift/40 py-1",
                      }),
                      (0, t.jsx)("button", {
                        type: "submit",
                        disabled: E.trim().length < 2 || "sending" === k,
                        className:
                          "font-mono-ui text-[12px] tracking-[0.12em] uppercase underline text-drift hover:text-lumen-cyan disabled:opacity-40 disabled:no-underline",
                        children: "sending" === k ? "sending…" : "submit",
                      }),
                    ],
                  }),
                ],
              }),
            "error" === k &&
              (0, t.jsx)("p", {
                className:
                  "font-mono-ui text-[11px] tracking-[0.12em] uppercase text-lumen-pink/80",
                children: "couldn't send — try again in a moment.",
              }),
          ],
        });
      },
    ]);
  },
  241341,
  (e) => {
    "use strict";
    var t = e.i(843476),
      n = e.i(536484),
      r = e.i(271645),
      s = e.i(17747),
      a = e.i(195219),
      i = e.i(367334),
      l = e.i(161194),
      d = e.i(87588),
      o = e.i(86062),
      u = e.i(467115),
      c = e.i(637812),
      p = e.i(198890),
      f = e.i(727305),
      h = e.i(84822);
    let m = { take: () => !0, give: () => {} };
    async function w(e, t, n) {
      try {
        let r = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: e,
          signal: n,
        });
        if (403 === r.status) return { kind: "closed" };
        if (!r.ok) return { kind: "failed", reason: r.status };
        let s = await r.json();
        if (
          "boolean" != typeof s?.accepted ||
          (s.accepted && (!s.tier || !Object.hasOwn(o.TIERS, s.tier))) ||
          (void 0 !== s.correction &&
            (!t ||
              s.accepted ||
              "string" != typeof s.correction ||
              !s.correction.trim()))
        )
          return { kind: "failed", reason: "invalid" };
        return { kind: "scored", data: s };
      } catch (e) {
        return {
          kind: "failed",
          reason: e instanceof SyntaxError ? "invalid" : "network",
        };
      }
    }
    async function g(e, t, n) {
      let r,
        s = JSON.stringify(e),
        a = 0,
        i = 0,
        { answer: l } = await (function (e, t, n = m) {
          return new Promise((r) => {
            let s = new Set(),
              a = [],
              i = 0,
              l = 0,
              d = !1,
              o = (e) => {
                if (!d) {
                  for (let e of ((d = !0), a)) clearTimeout(e);
                  for (let e of s) e.abort();
                  r(e ? { answer: e.answer, asked: i } : { asked: i });
                }
              },
              u = (t) => {
                if (t && !n.take()) return !1;
                let r = new AbortController();
                (s.add(r), i++);
                let a = () => {
                  (s.delete(r), t && n.give());
                };
                return (
                  Promise.resolve()
                    .then(() => e(r.signal))
                    .then(
                      (e) => {
                        (a(), o({ answer: e }));
                      },
                      () => {
                        (a(), d || s.size || c() || o());
                      },
                    ),
                  !0
                );
              },
              c = () => {
                for (; l < t.againAfterMs.length;) if ((l++, u(!0))) return !0;
                return !1;
              };
            (t.againAfterMs.forEach((e, t) => {
              a.push(
                setTimeout(() => {
                  d || l > t || ((l = t + 1), u(!0));
                }, e),
              );
            }),
              a.push(setTimeout(() => o(), t.giveUpMs)),
              u(!1));
          });
        })(
          async (t) => {
            2 == ++a && n(r?.reason ?? "slow", !0);
            let l = await w(s, e.previewCorrection, t);
            if ("failed" === l.kind) {
              if (
                "number" == typeof l.reason &&
                l.reason < 500 &&
                408 !== l.reason
              )
                return l;
              throw ((r = l), i++, Error("Daily submission failed"));
            }
            return l;
          },
          { againAfterMs: [2e3], giveUpMs: t ? 1e4 : 5e3 },
        ),
        d = l ?? (i === a ? r : void 0);
      if (!d || "failed" === d.kind) {
        let e = d?.reason ?? "timeout";
        return (n(e, !1), { kind: "failed", reason: e });
      }
      return d;
    }
    var v = e.i(139233),
      y = e.i(554801),
      b = e.i(948992),
      x = e.i(366732),
      E = e.i(912260),
      A = e.i(923644),
      k = e.i(128631),
      S = e.i(193705);
    function N(e, t, n, r) {
      return {
        promptId: e.id,
        promptText: e.text,
        rawAnswer: t,
        answer: null,
        tier: null,
        score: 0,
        ...(r ? { quip: r } : {}),
        ...(n ? { receipt: n } : {}),
      };
    }
    e.s(
      [
        "default",
        0,
        function () {
          let [e, m] = (0, r.useState)(null),
            [w, j] = (0, r.useState)(0),
            [I, R] = (0, r.useState)(null),
            [D, C] = (0, r.useState)(null),
            [T, O] = (0, r.useState)(null),
            [M, P] = (0, r.useState)(() => Date.now()),
            [_, W] = (0, r.useState)(""),
            [L, $] = (0, r.useState)(null),
            [U, K] = (0, r.useState)(null),
            [F, G] = (0, r.useState)(!1),
            [Y, B] = (0, r.useState)(0),
            [q, z] = (0, r.useState)(!1),
            [J, H] = (0, r.useState)(!1),
            [V, X] = (0, r.useState)(0),
            Z = (0, r.useRef)(null),
            Q = (0, r.useRef)(!1),
            ee = (0, r.useRef)(""),
            et = (0, r.useRef)(null),
            en = (0, r.useRef)(null),
            er = (0, r.useRef)({ restored: !1, round: -1, plunged: 0 }),
            [es, ea] = (0, r.useState)(0),
            ei = (0, r.useCallback)(() => {
              ((er.current = { restored: !1, round: -1, plunged: 0 }),
                ea((e) => e + 1));
            }, []),
            el = (0, r.useCallback)((e) => {
              ((Z.current = e), C(e), "done" !== e.phase && (0, c.saveGame)(e));
            }, []);
          ((0, r.useEffect)(() => {
            let e = () => {
              if (!Z.current) return;
              O((0, c.loadStats)());
              let e = Z.current?.phase;
              ("intro" === e || "done" === e) &&
                ((er.current = { restored: !1, round: -1, plunged: 0 }),
                j((e) => e + 1));
            };
            return (
              window.addEventListener(a.PROGRESS_DOWNLOADED, e),
              () => window.removeEventListener(a.PROGRESS_DOWNLOADED, e)
            );
          }, []),
            (0, r.useEffect)(() => {
              ee.current = (0, c.getPlayerId)();
              let e = new URLSearchParams(window.location.search).get(
                  "preview",
                ),
                t = e
                  ? `/api/today?preview=${encodeURIComponent(e)}`
                  : "/api/today",
                n = (0, i.waitForAccountHistory)(),
                r = !1;
              return (
                fetch(t)
                  .then(async (e) => {
                    if (!e.ok) {
                      let t = await e.json().catch(() => null);
                      throw Error(t?.error ?? "Couldn't load today's puzzle");
                    }
                    return e.json();
                  })
                  .then(async (e) => {
                    var t, a;
                    let i;
                    if ((await n, r)) return;
                    (m(e), (0, c.voidOutageZeroDay)(e.date));
                    let l = (0, c.loadStats)();
                    O(l);
                    let u = l.history[e.date];
                    if (u) {
                      let t = {
                        runId: u.runId,
                        revision: u.revision,
                        date: e.date,
                        dayNumber: e.dayNumber,
                        roundIndex: o.ROUNDS_PER_DAY - 1,
                        phase: "done",
                        previewEndsAt: null,
                        answerEndsAt: null,
                        results: u.results,
                      };
                      ((Z.current = t), C(t));
                      return;
                    }
                    let f = {
                        runId: (0, s.createCompletionRunId)(),
                        date: e.date,
                        dayNumber: e.dayNumber,
                        roundIndex: 0,
                        phase: "intro",
                        previewEndsAt: null,
                        answerEndsAt: null,
                        results: [],
                      },
                      h =
                        ((t = (0, c.loadGame)(e.date) ?? f),
                        (a = Date.now()),
                        ((i = {
                          ...(0, d.resumeDive)(t, a),
                          results: [...t.results],
                        }).revision =
                          "intro" === i.phase
                            ? e.revision
                            : (i.revision ?? e.revision)),
                        "preview" === i.phase &&
                          null !== i.previewEndsAt &&
                          a >= i.previewEndsAt &&
                          ((i.phase = "answering"),
                          (i.answerEndsAt = i.previewEndsAt + p.ANSWER_MS)),
                        "answering" === i.phase &&
                          null !== i.answerEndsAt &&
                          a >= i.answerEndsAt &&
                          !i.pendingAnswer &&
                          (i.results.push(N(e.prompts[i.roundIndex], null)),
                          (i.phase = "feedback"),
                          (i.answerEndsAt = null)),
                        i);
                    ((Z.current = h),
                      C(h),
                      P(Date.now()),
                      W(
                        "answering" === h.phase
                          ? (h.pendingAnswer ?? h.draft ?? "")
                          : "",
                      ),
                      $(
                        "answering" === h.phase ? (h.correction ?? null) : null,
                      ),
                      K("answering" === h.phase ? (h.rejected ?? null) : null),
                      (0, c.saveGame)(h));
                  })
                  .catch((e) => !r && R(e.message)),
                () => {
                  r = !0;
                }
              );
            }, [w]),
            (0, r.useEffect)(
              () => () => {
                Z.current = null;
              },
              [],
            ),
            (0, l.useDiveMenu)({
              game: D,
              gameRef: Z,
              setGame: el,
              input: _,
              correction: L,
              rejected: U,
              submitting: q,
              submittingRef: Q,
              setNow: P,
              label: `Daily dive #${D?.dayNumber ?? ""} \xb7 round ${(D?.roundIndex ?? 0) + 1} of 7`,
            }));
          let ed = D?.phase;
          ((0, r.useEffect)(() => {
            if (
              D?.pausedAt !== void 0 ||
              ("preview" !== ed && "answering" !== ed)
            )
              return;
            let e = setInterval(() => P(Date.now()), 100);
            return () => clearInterval(e);
          }, [ed, D?.pausedAt]),
            (0, r.useEffect)(() => {
              "answering" === ed && et.current?.focus();
            }, [ed, D?.roundIndex]));
          let eo = e && D ? e.prompts[D.roundIndex] : null,
            eu = (0, r.useCallback)(
              (e) => {
                let t = Z.current;
                t?.phase !== "answering" ||
                  (t.results.length === t.roundIndex &&
                    (H(!1),
                    W(""),
                    $(null),
                    K(null),
                    el({
                      ...t,
                      phase: "feedback",
                      pendingAnswer: void 0,
                      draft: "",
                      correction: null,
                      rejected: null,
                      previewEndsAt: null,
                      answerEndsAt: null,
                      results: [...t.results, e],
                    })));
              },
              [el],
            ),
            ec = (0, r.useCallback)(
              async (t, n) => {
                let r = Z.current;
                if (
                  !r ||
                  void 0 !== r.pausedAt ||
                  "answering" !== r.phase ||
                  !e ||
                  !eo ||
                  Q.current
                )
                  return;
                ((Q.current = !0), z(!0), H(!1), $(null), K(null));
                let s = {
                  ...r,
                  pendingAnswer: t,
                  draft: t,
                  correction: null,
                  rejected: null,
                };
                el(s);
                try {
                  et.current &&
                    en.current?.submitFx(et.current.getBoundingClientRect());
                } catch {}
                try {
                  let a = await g(
                    {
                      date: e.date,
                      revision: r.revision,
                      promptId: eo.id,
                      answer: t,
                      previewCorrection:
                        !n && (0, E.shouldPreviewAnswerCorrections)(),
                      playerId: ee.current,
                      runId: r.runId,
                    },
                    n,
                    (e, t) => {
                      Z.current === s &&
                        ((0, v.track)("daily_submit_error", {
                          day: r.dayNumber,
                          round: r.roundIndex + 1,
                          final: Number(n),
                          reason: e,
                          retrying: Number(t),
                        }),
                        t && K("reconnecting…"));
                    },
                  );
                  if (Z.current !== s) return;
                  if ("closed" === a.kind) return void G(!0);
                  if ("failed" === a.kind) {
                    (H(n),
                      K(n ? "Signal lost. Retry or " : "signal lost. resend"));
                    return;
                  }
                  K(null);
                  let { data: i } = a;
                  if (i.correction) {
                    W(i.correction);
                    let e = { from: t, to: i.correction };
                    ($(e),
                      el({
                        ...s,
                        pendingAnswer: i.correction,
                        draft: i.correction,
                        correction: e,
                      }),
                      et.current?.focus());
                    return;
                  }
                  if (i.accepted && i.tier)
                    eu({
                      promptId: eo.id,
                      promptText: eo.text,
                      rawAnswer: t,
                      answer: i.answer ?? t,
                      displayAnswer: i.displayAnswer,
                      tier: i.tier,
                      score: i.score ?? o.TIERS[i.tier].score,
                      quip: i.quip,
                      receipt: i.receipt,
                    });
                  else {
                    let e =
                      null !== r.answerEndsAt && Date.now() >= r.answerEndsAt;
                    if (n || e) eu(N(eo, t, i.receipt, i.rejectionReason));
                    else {
                      let e =
                        !i.checkSpelling && (0, E.shouldClearRejectedEntry)();
                      (el({ ...s, pendingAnswer: void 0, draft: e ? "" : t }),
                        i.checkSpelling
                          ? (K("Check your spelling."), et.current?.focus())
                          : (K(
                              i.rejectionReason
                                ? `${i.rejectionReason} Try again.`
                                : `"${t}": no echo. try again`,
                            ),
                            e && W("")),
                        B((e) => e + 1),
                        en.current?.rejectFx());
                    }
                  }
                } finally {
                  ((Q.current = !1), z(!1));
                }
              },
              [e, eo, eu, el],
            );
          (0, r.useEffect)(() => {
            if (D && e && !F && !J && void 0 === D.pausedAt) {
              if (
                "preview" === D.phase &&
                null !== D.previewEndsAt &&
                M >= D.previewEndsAt
              ) {
                let e = requestAnimationFrame(() => {
                  Z.current?.pausedAt === void 0 &&
                    el({
                      ...D,
                      phase: "answering",
                      answerEndsAt: D.previewEndsAt + p.ANSWER_MS,
                    });
                });
                return () => cancelAnimationFrame(e);
              } else if (
                "answering" === D.phase &&
                null !== D.answerEndsAt &&
                M >= D.answerEndsAt
              ) {
                if (Q.current) return;
                let e = setTimeout(() => {
                  if (Z.current !== D || Q.current) return;
                  let e = D.pendingAnswer ?? _.trim();
                  e && eo ? ec(e, !0) : eo && eu(N(eo, null));
                }, 0);
                return () => clearTimeout(e);
              }
            }
          }, [M, D, e, _, eo, ec, eu, el, J, F, q]);
          let ep = (0, r.useCallback)(
              (e) => {
                let t = Z.current;
                t &&
                  el({
                    ...t,
                    roundIndex: e,
                    phase: "preview",
                    previewEndsAt: Date.now() + p.PREVIEW_MS,
                    answerEndsAt: null,
                  });
              },
              [el],
            ),
            ef = (0, r.useCallback)(() => {
              let t = Z.current;
              t &&
                e &&
                (t.roundIndex >= o.ROUNDS_PER_DAY - 1
                  ? ((0, v.track)("game_complete", {
                      day: t.dayNumber,
                      score: t.results.reduce((e, t) => e + t.score, 0),
                    }),
                    O(
                      (0, c.recordFinishedDay)(
                        t.date,
                        t.dayNumber,
                        t.results,
                        t.runId,
                        t.revision,
                      ),
                    ),
                    (0, c.clearGame)(),
                    el({ ...t, phase: "done" }))
                  : ep(t.roundIndex + 1));
            }, [e, el, ep]);
          if (
            ((0, r.useEffect)(() => {
              if (
                !D ||
                "feedback" !== D.phase ||
                0 === D.results.length ||
                V < D.results.length
              )
                return;
              let e = (e) => {
                if (
                  "Enter" !== e.key ||
                  e.repeat ||
                  e.isComposing ||
                  e.altKey ||
                  e.ctrlKey ||
                  e.metaKey ||
                  e.shiftKey
                )
                  return;
                let t = e.target;
                (t &&
                  (t.isContentEditable ||
                    /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName))) ||
                  document.querySelector('dialog[open], [role="dialog"]') ||
                  (e.preventDefault(),
                  D.roundIndex < o.ROUNDS_PER_DAY - 1 &&
                    (0, x.playSfx)("descend"),
                  ef());
              };
              return (
                window.addEventListener("keydown", e),
                () => window.removeEventListener("keydown", e)
              );
            }, [D, V, ef]),
            (0, r.useEffect)(() => {
              let t = en.current;
              if (!D || !e || !t) return;
              let n = er.current,
                r = e.prompts[D.roundIndex];
              if ("done" === D.phase) {
                -2 !== n.round &&
                  ((n.round = -2), (n.restored = !0), t.finale());
                return;
              }
              if (!n.restored) {
                if (((n.restored = !0), "intro" === D.phase))
                  return void t.intro();
                let e =
                  "feedback" === D.phase ? D.results.slice(0, -1) : D.results;
                if (
                  (t.restore(
                    D.roundIndex,
                    r?.text ?? "",
                    e.map((e) => (0, b.outcomeToRestored)(e)),
                  ),
                  (n.round = D.roundIndex),
                  (n.plunged = e.length),
                  "feedback" === D.phase && D.results.length > 0)
                ) {
                  let e = D.results.reduce((e, t) => e + t.score, 0),
                    r = D.results.length;
                  (t.showLanded(
                    (0, b.outcomeToPlunge)(D.results[r - 1], e),
                    () => X((e) => Math.max(e, r)),
                  ),
                    (n.plunged = r));
                }
                return;
              }
              if (
                ("preview" === D.phase &&
                  n.round !== D.roundIndex &&
                  r &&
                  ((n.round = D.roundIndex),
                  t.descendToRound(D.roundIndex, r.text, 2400)),
                "feedback" === D.phase && n.plunged < D.results.length)
              ) {
                let e = D.results.length;
                n.plunged = e;
                let r = D.results.reduce((e, t) => e + t.score, 0);
                t.plunge((0, b.outcomeToPlunge)(D.results[e - 1], r), () =>
                  X((t) => Math.max(t, e)),
                );
              }
            }, [D, e, es]),
            (0, r.useEffect)(() => {
              if (D)
                if (
                  "answering" === D.phase &&
                  void 0 === D.pausedAt &&
                  null !== D.answerEndsAt
                ) {
                  let e = Math.max(0, D.answerEndsAt - M);
                  en.current?.setUrgency(1 - e / p.ANSWER_MS);
                } else en.current?.setUrgency(0);
            }, [M, D]),
            F)
          )
            return (0, t.jsxs)("div", {
              className: "ds-boot",
              children: [
                (0, t.jsx)(n.default, {
                  className: "krill",
                  alt: "",
                  width: 64,
                  height: 64,
                }),
                (0, t.jsx)("p", {
                  className: "ds-boot-title",
                  children: "midnight passed",
                }),
                (0, t.jsx)("p", {
                  className: "ds-boot-msg",
                  children:
                    "A fresh dive went live while this tab sat open, so this one can no longer score.",
                }),
                (0, t.jsx)("button", {
                  onClick: () => window.location.reload(),
                  className: "ds-next-btn",
                  children: "DIVE INTO TODAY",
                }),
              ],
            });
          if (I)
            return (0, t.jsxs)("div", {
              className: "ds-boot",
              children: [
                (0, t.jsx)(n.default, {
                  className: "krill",
                  alt: "",
                  width: 64,
                  height: 64,
                }),
                (0, t.jsx)("p", {
                  className: "ds-boot-title",
                  children: "no signal",
                }),
                (0, t.jsx)("p", { className: "ds-boot-msg", children: I }),
                (0, t.jsx)("button", {
                  onClick: () => window.location.reload(),
                  className: "ds-next-btn",
                  children: "RETRY",
                }),
              ],
            });
          if (!e || !D || !T)
            return (0, t.jsxs)("div", {
              className: "ds-boot",
              children: [
                (0, t.jsx)(n.default, {
                  className: "krill",
                  alt: "",
                  width: 64,
                  height: 64,
                }),
                (0, t.jsx)("p", {
                  className: "ds-boot-label",
                  children: "descending…",
                }),
              ],
            });
          if ("done" === D.phase) {
            let n = T.history[e.date];
            if (n)
              return (0, t.jsxs)(y.default, {
                ref: en,
                phase: "done",
                onReady: ei,
                children: [
                  (0, t.jsx)(A.default, {}),
                  (0, t.jsx)(k.default, {}),
                  (0, t.jsx)("div", {
                    className: "ds-done",
                    children: (0, t.jsx)("div", {
                      className: "ds-done-inner",
                      children: (0, t.jsx)(f.default, {
                        today: e,
                        entry: n,
                        stats: T,
                      }),
                    }),
                  }),
                ],
              });
          }
          let eh = D.results[D.results.length - 1],
            em = V >= D.results.length,
            ew = D.roundIndex >= o.ROUNDS_PER_DAY - 1,
            eg =
              "answering" === D.phase && null !== D.answerEndsAt
                ? Math.max(0, D.answerEndsAt - M)
                : p.ANSWER_MS,
            ev = "answering" === D.phase && eg <= 3050,
            ey =
              "preview" === D.phase && null !== D.previewEndsAt
                ? Math.max(0, Math.ceil((D.previewEndsAt - M) / 1e3))
                : 0;
          return (0, t.jsxs)(y.default, {
            ref: en,
            phase: D.phase,
            onReady: ei,
            opts: {
              surfaceNote: (function ({ date: e, dayNumber: t }) {
                return "2026-10-31" === e
                  ? "Happy Krilloween"
                  : "2026-12-25" === e
                    ? "Merry Krillmas"
                    : 100 === t
                      ? "100 days deep"
                      : void 0;
              })(e),
            },
            children: [
              "intro" === D.phase && (0, t.jsx)(A.default, {}),
              "intro" === D.phase && (0, t.jsx)(k.default, {}),
              "intro" === D.phase &&
                (0, t.jsx)(h.default, {
                  dayNumber: e.dayNumber,
                  streak: T.gamesPlayed > 0 ? T.currentStreak : void 0,
                  onBegin: () => {
                    ((0, x.playSfx)("begin"),
                      (0, v.track)("game_start", { day: e.dayNumber }),
                      ep(0));
                  },
                }),
              "preview" === D.phase &&
                (0, t.jsxs)("div", {
                  className: "ds-preview-pill ds-px",
                  children: [
                    "descending · the clock starts in ",
                    (0, t.jsx)("b", { children: ey }),
                  ],
                }),
              "answering" === D.phase &&
                (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)(S.default, { correction: L }),
                    U &&
                      (0, t.jsxs)(
                        "div",
                        {
                          className: "ds-reject ds-reject-shake",
                          "aria-live": "polite",
                          children: [
                            U,
                            J &&
                              eo &&
                              (0, t.jsx)("button", {
                                type: "button",
                                className: "ds-take-zero",
                                onClick: () => {
                                  Q.current ||
                                    eu(N(eo, D.pendingAnswer ?? null));
                                },
                                children: "take 0 and continue",
                              }),
                          ],
                        },
                        Y,
                      ),
                    (0, t.jsx)("form", {
                      className: "ds-dock" + (ev ? " hot" : ""),
                      onSubmit: (e) => {
                        if (
                          (e.preventDefault(), Z.current?.pausedAt === void 0)
                        ) {
                          if (J && D.pendingAnswer) ec(D.pendingAnswer, !0);
                          else if (
                            null !== D.answerEndsAt &&
                            Date.now() < D.answerEndsAt
                          ) {
                            let e = _.trim();
                            e && !q && ec(e, !1);
                          }
                        }
                      },
                      children: (0, t.jsxs)("div", {
                        className: "ds-dock-inner",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "ds-sonar-wrap",
                            children: [
                              (0, t.jsx)("div", {
                                className: "ds-sonar-scope",
                                children: (0, t.jsx)("div", {
                                  className: "ds-sweep" + (ev ? " hot" : ""),
                                }),
                              }),
                              (0, t.jsx)("div", {
                                className:
                                  "ds-time-digits" + (ev ? " hot" : ""),
                                children: Math.ceil(eg / 1e3),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "ds-input-col",
                            children: [
                              (0, t.jsx)("input", {
                                ref: et,
                                className: "ds-input",
                                value: _,
                                "aria-describedby": L
                                  ? "answer-correction"
                                  : void 0,
                                onChange: (e) => {
                                  if (
                                    null === D.answerEndsAt ||
                                    Date.now() >= D.answerEndsAt ||
                                    Q.current
                                  )
                                    return;
                                  (W(e.target.value),
                                    D.pendingAnswer &&
                                      el({
                                        ...D,
                                        pendingAnswer: void 0,
                                        draft: "",
                                        correction: null,
                                      }),
                                    $(null),
                                    K(null));
                                  let t = et.current?.getBoundingClientRect();
                                  if (t) {
                                    let n =
                                      t.left +
                                      14 +
                                      Math.min(
                                        11 * e.target.value.length,
                                        t.width - 28,
                                      );
                                    en.current?.typeFx(n, t.top);
                                  }
                                },
                                readOnly: 0 === eg,
                                placeholder: "type one answer…",
                                autoComplete: "off",
                                autoCorrect: "off",
                                autoCapitalize: "off",
                                spellCheck: !1,
                                enterKeyHint: "send",
                                maxLength: u.MAX_ANSWER_LENGTH,
                                "aria-label": "Your answer",
                              }),
                              (0, t.jsx)("div", {
                                className: "ds-fuse",
                                children: (0, t.jsx)("div", {
                                  className: "ds-fuse-fill",
                                  style: {
                                    transform: `scaleX(${eg / p.ANSWER_MS})`,
                                  },
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsx)("button", {
                            type: "submit",
                            disabled: !_.trim() || q,
                            className: "ds-dive-btn",
                            onMouseDown: (e) => e.preventDefault(),
                            children: q ? "…" : J ? "RETRY" : "DIVE",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              "feedback" === D.phase &&
                eh &&
                em &&
                (0, t.jsx)("div", {
                  className: "ds-next-wrap",
                  children: (0, t.jsx)("button", {
                    className: "ds-next-btn",
                    onClick: () => {
                      (ew || (0, x.playSfx)("descend"), ef());
                    },
                    children: ew ? "SURFACE ▲" : "DESCEND ▼",
                  }),
                }),
            ],
          });
        },
      ],
      241341,
    );
  },
]);
