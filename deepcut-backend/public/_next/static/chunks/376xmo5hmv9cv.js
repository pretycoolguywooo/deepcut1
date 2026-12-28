(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  32358,
  (e) => {
    "use strict";
    (e.i(415326),
      e.s([
        "formatRating",
        0,
        function (e) {
          return String(Math.round(e));
        },
      ]));
  },
  861736,
  (e) => {
    "use strict";
    var t = e.i(986968),
      a = e.i(299363),
      l = e.i(940806),
      r = e.i(415326);
    let s = {
        m: {
          file: "reef-m-clean.png",
          iw: 1024,
          ih: 1536,
          ax: 512,
          ay: 945,
          rx: 430,
          ry: 440,
          waterBottom: 390,
          zoom: 1.08,
        },
        d: {
          file: "reef-d-clean.png",
          iw: 1536,
          ih: 1024,
          ax: 768,
          ay: 650,
          rx: 620,
          ry: 270,
          waterBottom: 270,
          zoom: 1.05,
        },
      },
      o = (e, t, a) => Math.max(t, Math.min(a, e));
    function n(e, t, a) {
      let l = e < 1100 ? "m" : "d",
        r = s[l],
        n = Math.max(e / r.iw, t / r.ih) * r.zoom,
        i = o(a.cx - r.ax * n, e - r.iw * n, 0),
        d = o(a.cy - r.ay * n, Math.min(0, t - 90 - r.ih * n), 0),
        c = i + r.ax * n,
        h = d + r.ay * n,
        p = r.rx * n,
        u = r.ry * n,
        f = Math.max(0, 1 - Math.hypot(a.perch / 2 / p, 8 / u));
      return {
        cx: c,
        cy: h,
        rx: Math.min(a.rx, p * f),
        ry: Math.min(a.ry, u * f),
        pane: { k: l, s: n, ox: i, oy: d, w: r.iw * n, h: r.ih * n },
      };
    }
    let i = (e) => Math.atan2(Math.sin(e), Math.cos(e));
    var d = e.i(228551);
    let c = "/gen/party/",
      h = {
        plankton: "#8fa3c4",
        tooclever: "#ff9f43",
        schooler: "#4de3ff",
        rare: "#ff5252",
        deepcut: "#9d7bff",
        krillion: "#ffd166",
      },
      p = {
        plankton: "PLANKTON",
        tooclever: "TOO CLEVER",
        schooler: "SCHOOLER",
        rare: "RARE",
        deepcut: "DEEP CUT",
        krillion: "ONE IN A KRILLION",
      },
      u = {
        krill: { foot: 0.21, top: 0.18 },
        schooler: { foot: 0.3, top: 0.29 },
        rare: { foot: 0.1, top: 0.04 },
        deepcut: { foot: 0.28, top: 0.25 },
        "evil-krill": { foot: 0.21, top: 0.18 },
        hackmanite: { foot: 0.156, top: 0.133 },
        "fossil-krill": { foot: 0.191, top: 0.129 },
        "mantis-shrimp": { foot: 0.152, top: 0.141 },
        leviathan: { foot: 0.195, top: 0.145 },
      };
    function f(e, a = !1) {
      let l = (0, t.getMascotCharacter)(e);
      return a ? l.goldSprite : l.sprite;
    }
    function m(e) {
      return (0, t.getMascotCharacter)(e).color;
    }
    function y(e) {
      return e.tier ? h[e.tier] : "#3a5378";
    }
    let x =
        '<svg viewBox="0 0 7 6" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="1" y="0" width="2" height="1"/><rect x="4" y="0" width="2" height="1"/><rect x="0" y="1" width="7" height="2"/><rect x="1" y="3" width="5" height="1"/><rect x="2" y="4" width="3" height="1"/><rect x="3" y="5" width="1" height="1"/></svg>',
      g = [1, 6, 4, 8, 2, 5, 3, 7],
      v = [0, 0.24, 0.16, 0.2, 0.14, 0.16, 0.44, 0.2, 0.24],
      M = [
        0,
        166 / 305,
        0.625,
        180 / 278,
        213 / 244,
        213 / 285,
        245 / 293,
        178 / 270,
        167 / 287,
      ],
      b = [
        [0, 0.9],
        [0, 1.04],
        [1, 0.95],
        [1, 1.04],
        [2, 1],
        [3, 1.03],
      ],
      w = ["0", "1", "2", "3", "sleep"],
      N = [253, 304, 387, 370],
      k = 392 / 399,
      I = [1.2, 2.5, 3.9, 5.4, 7.1],
      P = (e, t) => e + Math.random() * (t - e),
      S = (e, t, a) => Math.max(t, Math.min(a, e)),
      j = (e, t, a) => e + (t - e) * a;
    e.s(
      [
        "HEART_SVG",
        0,
        x,
        "TIER_RANK",
        0,
        {
          plankton: 0,
          tooclever: 0,
          schooler: 1,
          rare: 2,
          deepcut: 3,
          krillion: 4,
        },
        "characterColor",
        0,
        m,
        "characterSprite",
        0,
        f,
        "createPufferEngine",
        0,
        function (e, L = {}) {
          let E = e.closest(".pf-root") ?? e,
            C = e.closest(".ds-stage") ?? e;
          e.innerHTML =
            '<div class="pf-layout-bounds" aria-hidden="true"></div><div class="pf-reef" aria-hidden="true"></div><canvas class="ds-sea"></canvas><div class="pf-ring"></div><canvas class="ds-fore"></canvas><div class="ds-dim"></div><div class="ds-vignette"></div><div class="ds-edge"></div><div class="ds-flash"></div>';
          let T = e.querySelector(".pf-layout-bounds"),
            R = e.querySelector(".pf-reef"),
            $ = e.querySelector(".ds-sea"),
            A = e.querySelector(".ds-fore"),
            O = $.getContext("2d"),
            F = A.getContext("2d"),
            _ = e.querySelector(".pf-ring"),
            z = e.querySelector(".ds-dim"),
            H = e.querySelector(".ds-edge"),
            q = e.querySelector(".ds-flash"),
            D = (0, d.createWorldRenderer)(E, { maxFrameRate: 60 }),
            U = (0, a.watchSeasonalKrillImages)(e),
            K = D.revision,
            V = !1,
            Y = new Set(),
            B = (e, t) => {
              let a = setTimeout(() => {
                (Y.delete(a), V || t());
              }, e);
              return (Y.add(a), a);
            },
            W = (e) => {
              let t = new Image();
              return ((t.decoding = "async"), (t.src = e), t);
            },
            G = { m: W(c + s.m.file), d: W(c + s.d.file) },
            Z = { m: "#091426", d: "#091426" };
          for (let e of ["m", "d"])
            ((G[e].className = "pf-reef-art pf-smooth"),
              (G[e].alt = ""),
              R.appendChild(G[e]),
              (G[e].onload = () => {
                if (!V) {
                  try {
                    let t = document.createElement("canvas");
                    ((t.width = 8), (t.height = 1));
                    let a = t.getContext("2d");
                    a.drawImage(
                      G[e],
                      0,
                      G[e].naturalHeight - 2,
                      G[e].naturalWidth,
                      2,
                      0,
                      0,
                      8,
                      1,
                    );
                    let l = a.getImageData(3, 0, 1, 1).data;
                    Z[e] = `rgb(${l[0]},${l[1]},${l[2]})`;
                  } catch {}
                  ef();
                }
              }));
          let J = {
              mode: "door",
              phase: "door",
              players: [],
              meId: null,
              openSeats: 0,
              holderId: null,
              holderSince: null,
              maxLives: 2,
              meterTarget: r.METER_FULL,
              levelOverride: null,
            },
            Q = new Map(),
            X = [],
            ee = I.slice(),
            et = "",
            ea = 0,
            el = null,
            er = null,
            es = 390,
            eo = 844,
            en = !0,
            ei = 1,
            ed = "",
            ec = 0,
            eh = 0,
            ep = 844,
            eu = {
              cx: 195,
              cy: 450,
              rx: 140,
              ry: 130,
              spr: 50,
              perch: 66,
              fs: 124,
              Z: 1,
              pane: { k: "m", s: 1, ox: 0, oy: 0, w: 0, h: 0 },
            };
          function ef() {
            let e = eu.pane,
              t = G[e.k],
              a = t.complete && t.naturalWidth > 0,
              l = `${e.k}|${e.ox}|${e.oy}|${e.w}|${e.h}|${a}|${Z[e.k]}`;
            if (l !== ed) {
              for (let t of ((ed = l),
              (R.style.background = a
                ? Z[e.k]
                : "linear-gradient(#123a5e, #0b1f38 60%, #060c18)"),
              ["m", "d"]))
                G[t].style.display = a && t === e.k ? "block" : "none";
              ((t.style.left = e.ox + "px"),
                (t.style.top = e.oy + "px"),
                (t.style.width = e.w + "px"),
                (t.style.height = e.h + "px"));
            }
          }
          function em() {
            let e,
              t = es,
              a = eo;
            ((es = E.clientWidth || innerWidth),
              (eo = E.clientHeight || innerHeight));
            let l = T.clientHeight || eo,
              r = E.querySelector(".ds-dock");
            for (let e of ((ep = r?.offsetHeight ? r.offsetTop : l),
            (en = es < 1100),
            (ei = D.pixelRatio(es, eo)),
            [$, A])) {
              let t = Math.round(es * ei),
                a = Math.round(eo * ei);
              (e.width !== t && (e.width = t),
                e.height !== a && (e.height = a),
                (e.style.width = es + "px"),
                (e.style.height = eo + "px"));
            }
            (O.setTransform(ei, 0, 0, ei, 0, 0),
              F.setTransform(ei, 0, 0, ei, 0, 0));
            let s = J.mode,
              i = "lobby" === s;
            E.toggleAttribute("data-short", en ? l < 790 : l < 700);
            let d = 1;
            if ("door" === s)
              ((d = en ? S(eo / 844, 0.75, 1) : S(eo / 800, 0.8, 1.1)),
                (eu.cx = es / 2),
                (eu.cy = en ? Math.round(214 * d + 14) : Math.round(0.5 * eo)),
                (eu.rx = en ? 120 : 220),
                (eu.ry = en ? 70 : 120),
                (eu.fs = Math.round((en ? 104 : 150) * d)),
                (eu.spr = Math.round(70 * d)),
                (eu.perch = Math.round(72 * d)),
                (eu.pane = n(es, eo, eu).pane));
            else {
              var c, h, p;
              let e,
                t,
                a,
                r,
                s,
                u,
                f,
                m,
                y,
                x,
                g,
                v,
                M,
                b,
                w = i ? null : (L.cardBottom?.() ?? null),
                N = i ? E.querySelector(".pf-lobby-title") : null,
                k = N
                  ? N.getBoundingClientRect().bottom -
                    E.getBoundingClientRect().top
                  : (w ?? 208),
                I = L.floorTop?.() ?? void 0,
                P = J.players.some((e) => !!e.rating),
                S =
                  ((c = es),
                  (h = eo),
                  (p = {
                    lobby: i,
                    cardBottom: k,
                    seats: X.length,
                    bottomInset: eo - l,
                    floor: I ?? void 0,
                    ratings: P,
                  }),
                  (e = c < 1100),
                  (t = p.seats > 8),
                  (a = Math.max(p.cardBottom, e ? 148 : 190) + (e ? 62 : 78)),
                  (r =
                    h -
                    (p.bottomInset ?? 0) -
                    (p.lobby
                      ? e
                        ? c < 700
                          ? 220
                          : 230
                        : 170
                      : e
                        ? 150
                        : 144)),
                  void 0 !== p.floor &&
                    (r = Math.max(
                      a + 120,
                      Math.min(r, p.floor - 52 - (p.ratings && t ? 14 : 0)),
                    )),
                  (s = o((r - a) / (e ? 330 : 350), 0.72, 1)),
                  (u = Math.max(
                    0.78,
                    Math.min(1, Math.sqrt(8 / Math.max(1, p.seats))),
                  )),
                  (f = Math.round((e ? o(0.15 * c, 70, 104) : 92) * s * u)),
                  (m = Math.round((e ? o(0.155 * c, 72, 108) : 96) * s * u)),
                  (y = Math.round((e ? o(0.3 * c, 124, 170) : 150) * s)),
                  (x = c < 700 ? 48 : 64),
                  (g = e ? 8 : 276),
                  (v = {
                    cx: c / 2,
                    cy: (a + r) / 2,
                    rx: Math.max(
                      60,
                      Math.min(
                        t ? (e ? 400 : 560) : 320,
                        c / 2 - g - x - m / 2 - 6,
                      ),
                    ),
                    ry: Math.max(50, Math.min(t ? 380 : 230, (r - a) / 2)),
                    perch: m,
                  }),
                  (b = Math.min((M = n(c, h, v)).cx - g, c - g - M.cx)),
                  {
                    ...M,
                    rx: Math.min(M.rx, Math.max(40, b - x - m / 2 - 6)),
                    ry: Math.min(
                      M.ry,
                      Math.max(40, Math.min(M.cy - a, r - M.cy)),
                    ),
                    spr: f,
                    perch: m,
                    fs: y,
                    Z: s,
                  });
              (Object.assign(eu, S), (d = S.Z));
            }
            ((eu.Z = d), E.toggleAttribute("data-tight", d < 0.86));
            let u = X.length > 8;
            (E.toggleAttribute("data-crowded", u),
              E.style.setProperty("--pf-spr", eu.spr + "px"),
              E.style.setProperty("--pf-perch", eu.perch + "px"),
              (eh = "round" === J.mode ? (L.cardBottom?.() ?? 0) : 0),
              (e = X.length),
              X.forEach((t, a) => eg(t, a, e)),
              ef(),
              ec !== eu.fs &&
                ((ec = eu.fs),
                (ek.body.style.width = eu.fs + "px"),
                (ek.body.style.height = eu.fs * k + "px"),
                (ek.body.style.left = -eu.fs / 2 + "px"),
                (ek.body.style.top = (-eu.fs * k) / 2 + "px")),
              (t !== es || a !== eo || eC !== D.revision) &&
                (function () {
                  ((eE = []), (eC = D.revision));
                  let e = Math.round(
                    ((es * eo) / (en ? 4200 : 7e3)) * D.particleScale,
                  );
                  for (let t = 0; t < e; t++)
                    eE.push({
                      x: Math.random() * es,
                      y: Math.random() * eo,
                      v: P(4, 12),
                      a: P(0.12, 0.42),
                      s: 0.2 > Math.random() ? 3 : 2,
                      ph: 9 * Math.random(),
                    });
                })(),
              D.invalidate());
          }
          let ey = () => em();
          addEventListener("resize", ey);
          let ex = new ResizeObserver(ey);
          function eg(e, t, a) {
            let l = (function (e, t, a) {
                let l = (t / a) * Math.PI * 2;
                if (a > 8) {
                  let r = [0];
                  for (let t = 1; t <= 128; t++) {
                    let a = Math.PI / 2 + ((t - 0.5) / 128) * Math.PI * 2;
                    r.push(
                      r[t - 1] +
                        Math.hypot(e.rx * Math.sin(a), e.ry * Math.cos(a)),
                    );
                  }
                  let s = (r[128] * t) / a,
                    o = Math.max(
                      1,
                      r.findIndex((e) => e >= s),
                    ),
                    n = (s - r[o - 1]) / (r[o] - r[o - 1]);
                  l = ((o - 1 + n) / 128) * Math.PI * 2;
                }
                let r = Math.PI / 2 + l;
                return {
                  x: e.cx + Math.cos(r) * e.rx,
                  y: e.cy + Math.sin(r) * e.ry,
                  a: r,
                };
              })(eu, t, a),
              r = j(0.8, 1, (Math.sin(l.a) + 1) / 2),
              s = eu.perch * M[e.perch],
              o = v[e.perch],
              n = l.y - (1 - o) * s * r;
            ((e.pos = { x: l.x, y: n, k: r }),
              (e.el.style.transform = `translate(${l.x.toFixed(1)}px, ${n.toFixed(1)}px)`),
              (e.el.style.zIndex = String(100 + Math.round(l.y))),
              e.el.classList.toggle("face-l", l.x < eu.cx - 8),
              (e.body.style.transform = `scale(${r.toFixed(3)})`),
              (e.body.style.transformOrigin = "0 0"),
              (e.perchImg.style.top = -o * s + "px"));
            let i = a > 8 && Math.abs(Math.cos(l.a)) > 0.75,
              d = es < 700 ? 48 : 64;
            ((e.plate.style.left = i
              ? (l.x < eu.cx
                  ? (-eu.perch * r) / 2 - d - 4
                  : (eu.perch * r) / 2 + 4
                ).toFixed(1) + "px"
              : ""),
              (e.plate.style.top =
                ((1 - o) * s * r + (i ? -18 : 5)).toFixed(1) + "px"),
              (e.meter.style.top = ((1 - o) * s * r - 7).toFixed(1) + "px"),
              (e.meter.style.width = Math.round(eu.perch * r * 0.6) + "px"));
            let c = u[e.p?.character ?? "krill"] ?? u.krill;
            (e.el.style.setProperty("--pf-foot", String(c.foot)),
              (e.headY = (1 - c.foot - c.top) * eu.spr * r),
              ev(e),
              e.el.style.setProperty(
                "--pf-sink-y",
                ((1 - o) * s * r * 0.5 + 18).toFixed(0) + "px",
              ));
          }
          function ev(e) {
            var t;
            let a, l, r, s;
            if (!e.say.textContent || !e.say.offsetHeight) return;
            let n = e.say.offsetHeight,
              i =
                ((l = Math.max(
                  (a =
                    (t = {
                      seatX: e.pos.x,
                      seatY: e.pos.y,
                      headY: e.headY,
                      plateBottom:
                        e.pos.y + e.plate.offsetTop + e.plate.offsetHeight,
                      width: e.say.offsetWidth,
                      height: n,
                      viewportWidth: es,
                      cardBottom: eh,
                      dockTop: ep,
                    }).cardBottom + 8),
                  t.dockTop - t.height - 8,
                )),
                (s =
                  (r = t.seatY - t.headY - 16 - t.height) >= a + 46
                    ? r
                    : t.plateBottom + 8),
                {
                  x: o(
                    t.seatX,
                    t.width / 2 + 8,
                    t.viewportWidth - t.width / 2 - 8,
                  ),
                  top: o(s, a, l),
                });
            ((e.say.style.left = (i.x - e.pos.x).toFixed(1) + "px"),
              (e.say.style.bottom = (e.pos.y - i.top - n).toFixed(1) + "px"));
          }
          function eM(e) {
            return Q.get(e) ?? null;
          }
          function eb(e, t, a, l) {
            ((e.say.className =
              "pf-say ds-chip ds-px" + (t ? " on" : "") + (a ? " " + a : "")),
              (e.say.textContent = t),
              l
                ? e.say.style.setProperty("--cc", `var(--tier-${l}, ${h[l]})`)
                : e.say.style.removeProperty("--cc"),
              ev(e));
          }
          function ew(e, t) {
            let a = e.p,
              l = !!a && a.id === J.meId;
            if (
              (e.el.classList.toggle("me", l),
              e.el.classList.toggle("open", !a),
              e.el.classList.toggle("away", !!a && !a.connected),
              a)
            ) {
              let t,
                l = f(a.character, e.gold);
              (e.spr.getAttribute("src") !== l && (e.spr.src = l),
                (e.spr.alt = a.name),
                e.el.style.setProperty(
                  "--pf-glow",
                  ((t = parseInt(m(a.character).slice(1), 16)),
                  `rgba(${(t >> 16) & 255},${(t >> 8) & 255},${255 & t},0.4)`),
                ));
            }
            ((e.name.textContent = a?.name ?? ""),
              (e.name.title = a?.name ?? ""));
            let r = a ? a.lives : J.maxLives,
              s =
                null !== e.heartPop && t < e.heartPopUntil ? e.heartPop : null,
              o = t < e.spareUntil ? r - 1 : null,
              n = `${r}|${J.maxLives}|${s}|${o}`;
            n !== e.heartsKey &&
              ((e.heartsKey = n),
              e.hearts.style.setProperty(
                "--hearts",
                String(Math.min(5, Math.max(J.maxLives, r, 2))),
              ),
              (e.hearts.innerHTML = (function (e, t, a) {
                let l = Math.max(J.maxLives, e, 2),
                  r = "";
                for (let s = 0; s < l; s++) {
                  let l =
                    (s < e ? "" : " empty") +
                    (s === t ? " pop" : "") +
                    (s === a ? " gain" : "");
                  r += `<i class="pf-heart${l}">${x}</i>`;
                }
                return r;
              })(r, s, o)));
            let i = a?.rating ?? "",
              d = a?.ratingDelta ?? null,
              c = `${i}|${d}`;
            if (c !== e.eloKey) {
              if (
                ((e.eloKey = c),
                (e.elo.textContent = ""),
                i && (e.elo.append(i), null !== d))
              ) {
                let t = document.createElement("i");
                ((t.className = d > 0 ? "up" : d < 0 ? "down" : ""),
                  (t.textContent = d > 0 ? ` +${d}` : d < 0 ? ` ${d}` : " ±0"),
                  e.elo.append(t));
              }
              e.elo.title = i ? "Rating" : "";
            }
            let p = a ? a.segs : [],
              u = t < e.spareUntil,
              g =
                J.meterTarget +
                ":" +
                p.map((e) => `${e.tier}:${e.amt}`).join(",") +
                (u ? "!" : "");
            g !== e.meterKey &&
              ((e.meterKey = g),
              (e.meter.innerHTML = u
                ? `<i style="width:100%;background:${h.krillion}"></i>`
                : p
                    .map(
                      (e) =>
                        `<i style="width:${(e.amt / J.meterTarget) * 100}%;background:${y(e)}"></i>`,
                    )
                    .join("")),
              e.meter.classList.toggle(
                "full",
                u || (!!a && a.meter >= J.meterTarget),
              ));
            let v =
              "round" === J.mode &&
              "round" === J.phase &&
              !!a &&
              a.id === J.holderId &&
              t >= ea;
            if (
              (e.el.classList.toggle("hold", v),
              e.el.classList.toggle(
                "out",
                !!a && !a.alive && null !== a.place && !e.outHold,
              ),
              e.el.classList.toggle(
                "waiting",
                !!a && !a.alive && null === a.place && "round" === J.mode,
              ),
              a?.hideFreeText &&
                e.say.classList.contains("bad") &&
                ((e.sayUntil = 0), eb(e, "", "")),
              (!v &&
                a &&
                a.alive &&
                "round" === J.mode &&
                "round" === J.phase) ||
                (e.rest = null),
              t >= e.sayUntil)
            ) {
              let t = v && a && a.typing ? a.typing : "";
              t
                ? eb(e, t, "caret")
                : e.rest
                  ? eb(e, e.rest.text, "rest", e.rest.tier)
                  : eb(e, "", "");
            }
          }
          ex.observe(T);
          let eN = document.createElement("div");
          ((eN.className = "pf-puffer"),
            (eN.innerHTML = `<div class="pf-pbody">${w.map((e) => `<img class="pf-smooth" src="${c}puffer-${e}.png" alt="">`).join("")}</div><span class="pf-zz"></span>`),
            _.appendChild(eN));
          let ek = {
            x: 195,
            y: 420,
            level: 0,
            shown: -1,
            pop: 0,
            popV: 0,
            face: 1,
            rot: 0,
            trot: 0,
            visible: !0,
            sleep: !0,
            spin: 0,
            alpha: 1,
            el: eN,
            body: eN.firstChild,
            imgs: [...eN.firstChild.children],
            zz: eN.querySelector(".pf-zz"),
            override: null,
          };
          function eI(e, t = !0) {
            if ((e = S(e, 0, 5)) === ek.level) return;
            let a = e > ek.level;
            ((ek.level = e),
              t && (ek.popV += a ? 3.4 : -1.2),
              a &&
                t &&
                (function () {
                  let e = eS();
                  for (let t = 0; t < 6; t++) {
                    let t =
                        P(-0.9, 0.9) + (1 === ek.face ? Math.PI : 0) + ek.rot,
                      a = P(20, 44);
                    ej.push({
                      k: "suck",
                      x: e.x + Math.cos(t) * a,
                      y: e.y + Math.sin(t) * a,
                      tx: e.x,
                      ty: e.y,
                      life: 0,
                      max: P(0.35, 0.55),
                      r: P(1.4, 2.6),
                    });
                  }
                })(),
              L.onLevel?.(e));
          }
          function eP() {
            return J.holderId ? eM(J.holderId) : null;
          }
          function eS() {
            let [e, t] = b[ek.level],
              a = eu.fs * (N[e] / 399) * 0.5 * t,
              l = 0.03 * eu.fs,
              r = Math.cos(ek.rot),
              s = Math.sin(ek.rot),
              o = -(0.97 * a) * ek.face;
            return { x: ek.x + o * r - l * s, y: ek.y + o * s + l * r, r: a };
          }
          let ej = [];
          function eL(e, t, a = {}) {
            ej.push({
              k: "bub",
              x: e,
              y: t,
              vx: a.vx ?? P(-8, 8),
              vy: a.vy ?? P(-50, -26),
              r: a.r ?? P(1.6, 4),
              life: 0,
              max: a.max ?? P(1.6, 3.2),
              ph: 9 * Math.random(),
              drag: a.drag ?? 1.4,
              a: a.a ?? 0.7,
            });
          }
          let eE = [],
            eC = -1,
            eT = [],
            eR = 0,
            e$ = 0,
            eA = 0,
            eO = !1;
          function eF(e, t, a) {
            let l = document.createElement("div");
            l.className = "pf-rise";
            let r = e.pos.x - eu.cx;
            ((l.style.left = (30 > Math.abs(r) ? 0 : r > 0 ? -40 : 40) + "px"),
              l.style.setProperty("--tc", a),
              (l.innerHTML = t),
              (l.style.bottom = e.headY + 44 + "px"),
              e.inEl.appendChild(l),
              B(1800, () => l.remove()));
          }
          function e_(e, t) {
            (e.classList.remove(t), e.offsetWidth, e.classList.add(t));
          }
          function ez() {
            ((ek.y = -60),
              (ek.x = eu.cx + P(-40, 40)),
              (ek.level = 0),
              (ek.pop = 0),
              (ek.popV = 0),
              (ek.visible = !0),
              (ek.alpha = 1));
          }
          return (
            em(),
            (ek.x = eu.cx),
            (ek.y = eu.cy + 6),
            D.start(
              function (e, t, a) {
                var l, r;
                if (V) return;
                K !== D.revision && ((K = D.revision), em());
                let o = Math.min(0.05, t),
                  n = Date.now();
                eI(
                  (function (e) {
                    if (
                      "round" !== J.mode ||
                      "round" !== J.phase ||
                      !ek.visible ||
                      e < ea
                    )
                      return 0;
                    if (null !== J.levelOverride) return J.levelOverride;
                    if (null === J.holderSince || !J.holderId) return 0;
                    let t = (e - J.holderSince) / 1e3;
                    if (t < 0) return 0;
                    let a = 0;
                    for (let e of ee) t >= e && a++;
                    return a;
                  })(n),
                );
                let d =
                  ek.level >= 5 &&
                  "round" === J.phase &&
                  !!J.meId &&
                  J.holderId === J.meId;
                (d !== eO && ((eO = d), H.classList.toggle("danger", d)),
                  (function (e, t) {
                    var a, l, r, s, o;
                    let n = (function () {
                        if (ek.override) return ek.override;
                        let e = eu.cx,
                          t = eu.cy + 6,
                          a = eP();
                        if (a && "round" === J.mode && "round" === J.phase) {
                          let l = a.pos.x - e,
                            r = a.pos.y - t,
                            s = Math.hypot(l, r) || 1;
                          ((e += (l / s) * (en ? 12 : 18) * eu.Z),
                            (t += (r / s) * 4));
                        }
                        return { x: e, y: t };
                      })(),
                      d = ek.sleep ? Math.sin(1.45 * t) : 0,
                      c = ek.sleep
                        ? 2 * Math.sin(0.72 * t) + 0.8 * d
                        : 4 * Math.sin(1.7 * t) + 2 * Math.sin(0.63 * t);
                    ((ek.x = j(ek.x, n.x, 1 - Math.pow(0.02, e))),
                      (ek.y = j(ek.y, n.y + c, 1 - Math.pow(0.02, e))));
                    let h = eP();
                    if (h && "round" === J.mode && !ek.override) {
                      let e,
                        t,
                        r,
                        s = h.pos.x - ek.x,
                        o = h.pos.y - 0.5 * h.headY - ek.y,
                        n =
                          ((a = ek.face),
                          (l = ek.rot),
                          (t = i(
                            l +
                              ((e = Math.abs(s) > 30 ? (s > 0 ? -1 : 1) : a) !==
                              a
                                ? Math.PI
                                : 0),
                          )),
                          (r =
                            0.001 > Math.hypot(s, o)
                              ? t
                              : Math.atan2(-e * o, -e * s)),
                          { face: e, rotation: t, target: r });
                      ((ek.face = n.face),
                        (ek.rot = n.rotation),
                        (ek.trot = n.target));
                    } else
                      ek.override
                        ? ((ek.face = ek.override.face), (ek.trot = 0))
                        : (ek.trot = ek.sleep
                            ? -0.1 + 0.025 * Math.sin(0.72 * t)
                            : 0.06 * Math.sin(0.4 * t));
                    ((r = ek.rot),
                      (s = ek.trot),
                      (o = 1 - Math.pow(0.05, e)),
                      (ek.rot = i(r + i(s - r) * o)),
                      (ek.popV += (-(120 * ek.pop) - 11 * ek.popV) * e),
                      (ek.pop += ek.popV * e),
                      ek.spin > 0 &&
                        (ek.spin = Math.max(0, ek.spin - 2.4 * e)));
                    let [p, u] = b[ek.level],
                      f = ek.sleep ? 4 : p;
                    (f !== ek.shown &&
                      (ek.imgs.forEach((e, t) =>
                        e.classList.toggle("on", t === f),
                      ),
                      (ek.shown = f)),
                      ek.el.classList.toggle("furious", ek.level >= 5));
                    let m = 0,
                      y = 0;
                    if (ek.level >= 4 && ek.visible) {
                      let e = ek.level >= 5 ? 2.2 : 0.8;
                      ((m = (Math.random() - 0.5) * e * 2),
                        (y = (Math.random() - 0.5) * e * 2));
                    }
                    let x = u * (1 + 0.08 * ek.pop) * (ek.visible ? 1 : 0.001),
                      g =
                        ek.spin > 0
                          ? -((1 - ek.spin) * Math.PI * 2 * ek.face)
                          : 0,
                      v = eu.fs;
                    if (
                      ((ek.el.style.transform = `translate(${(ek.x + m).toFixed(1)}px, ${(ek.y + y).toFixed(1)}px)`),
                      (ek.el.style.zIndex = String(
                        100 + Math.round(ek.y + 18),
                      )),
                      (ek.body.style.transform = `rotate(${(ek.rot + g).toFixed(3)}rad) scale(${(ek.face * x * (1 + 0.012 * d)).toFixed(3)}, ${(x * (1 + 0.025 * d)).toFixed(3)})`),
                      (ek.body.style.opacity = ek.alpha.toFixed(2)),
                      (ek.zz.style.display =
                        ek.sleep && ek.visible ? "block" : "none"),
                      ek.sleep)
                    ) {
                      let e = (0.45 * t) % 1,
                        a = e < 0.33 ? "z" : e < 0.66 ? "z z" : "z z z";
                      (ek.zz.textContent !== a && (ek.zz.textContent = a),
                        (ek.zz.style.transform = `translate(${(0.18 * v).toFixed(0)}px, ${(-(0.32 * v) - 14 * e).toFixed(0)}px)`),
                        (ek.zz.style.opacity = String(
                          0.4 + 0.5 * Math.sin(e * Math.PI),
                        )));
                    }
                  })(o, a));
                let c = ej.length > 0;
                for (let e = ej.length - 1; e >= 0; e--) {
                  let t = ej[e];
                  if (((t.life += o), t.life > t.max)) {
                    ej.splice(e, 1);
                    continue;
                  }
                  if ("bub" === t.k)
                    ((t.vx *= Math.exp(-t.drag * o)),
                      (t.vy = j(t.vy, -38, 1 - Math.exp(-1.2 * o))),
                      (t.x += (t.vx + 6 * Math.sin(4 * t.life + t.ph)) * o),
                      (t.y += t.vy * o));
                  else if ("spine" === t.k) {
                    let e = Math.exp(-2.6 * o);
                    ((t.vx *= e),
                      (t.vy = t.vy * e + 10 * o),
                      (t.x += t.vx * o),
                      (t.y += t.vy * o),
                      (t.rot +=
                        t.vr * o * (Math.hypot(t.vx, t.vy) / 200 + 0.08)));
                  } else if ("spark" === t.k)
                    ((t.x += t.vx * o),
                      (t.y += t.vy * o),
                      (t.vy *= Math.exp(-0.8 * o)));
                  else if ("trail" === t.k) {
                    let e = t.life / t.max;
                    ((t.x = j(t.sx, t.tx, e)),
                      (t.y = j(t.sy, t.ty, e) - 10 * Math.sin(e * Math.PI)));
                  }
                }
                if (
                  (!(function (e, t) {
                    let a,
                      l,
                      r,
                      o = eu.pane;
                    if (
                      (O.clearRect(0, 0, es, eo), ek.visible && !ek.override)
                    ) {
                      let [e, t] = b[ek.level],
                        a = eu.fs * (N[e] / 399) * t * 0.42,
                        l = Math.max(eu.cy + 0.42 * eu.ry, ek.y + 0.5 * eu.fs),
                        r = S((l - ek.y) / (0.7 * eu.fs), 0.6, 1.4);
                      ((O.fillStyle = `rgba(3,8,18,${(0.32 / r).toFixed(3)})`),
                        O.beginPath(),
                        O.ellipse(
                          Math.round(ek.x),
                          Math.round(l),
                          a * (1.1 - 0.15 * r),
                          0.26 * a,
                          0,
                          0,
                          2 * Math.PI,
                        ),
                        O.fill());
                    }
                    let n =
                      (a = Math.min(eo, o.oy + s[o.k].waterBottom * o.s) - 24) >
                      24
                        ? { top: 24, bottom: a }
                        : null;
                    (n &&
                      D.particleScale &&
                      eT.length < 2 &&
                      Math.random() < 0.08 * t &&
                      ((l = 0.5 > Math.random()),
                      (r = P(9, 15) * (en ? 1 : 1.3)),
                      eT.push({
                        x: l ? -30 : es + 30,
                        y: P(n.top, n.bottom),
                        v: P(10, 22) * (l ? 1 : -1),
                        sz: r,
                        ph: 9 * Math.random(),
                        n: 0.4 > Math.random() ? 3 : 1,
                      })),
                      (O.fillStyle = "rgba(6,16,32,0.55)"));
                    for (let a = eT.length - 1; a >= 0; a--) {
                      let l = eT[a];
                      if (
                        ((l.x += l.v * t),
                        !D.particleScale ||
                          !n ||
                          l.y < n.top ||
                          l.y > n.bottom ||
                          l.x < -60 ||
                          l.x > es + 60)
                      ) {
                        eT.splice(a, 1);
                        continue;
                      }
                      for (let t = 0; t < l.n; t++) {
                        let a = Math.sign(l.v),
                          r = Math.round(l.x - a * t * l.sz * 1.8),
                          s = Math.round(
                            l.y + 3 * Math.sin(1.4 * e + l.ph + t) + 5 * t,
                          );
                        (O.beginPath(),
                          O.ellipse(r, s, l.sz, 0.42 * l.sz, 0, 0, 2 * Math.PI),
                          O.fill(),
                          O.beginPath(),
                          O.moveTo(r - a * l.sz * 0.8, s),
                          O.lineTo(r - a * l.sz * 1.6, s - 0.5 * l.sz),
                          O.lineTo(r - a * l.sz * 1.6, s + 0.5 * l.sz),
                          O.closePath(),
                          O.fill());
                      }
                    }
                    for (let a of eE)
                      ((a.y += a.v * t),
                        (a.x += 3 * Math.sin(0.5 * e + a.ph) * t),
                        a.y > eo + 4 &&
                          ((a.y = -4), (a.x = Math.random() * es)),
                        (O.fillStyle = `rgba(200,220,255,${a.a})`),
                        O.fillRect(
                          2 * Math.round(a.x / 2),
                          2 * Math.round(a.y / 2),
                          a.s,
                          a.s,
                        ));
                    if ((eR -= t) <= 0 && D.particleScale) {
                      eR = P(0.35, 0.9);
                      let e = P(0, 2 * Math.PI);
                      eL(
                        eu.cx + Math.cos(e) * eu.rx * P(0.9, 1.3),
                        eu.cy + Math.sin(e) * eu.ry * P(0.9, 1.2) + 10,
                        { r: P(1.4, 3), a: 0.45, max: P(2.5, 4) },
                      );
                    }
                  })(a, o),
                  (c || ej.length) &&
                    (F.clearRect(0, 0, es, eo),
                    !(function (e) {
                      for (let t of ej) {
                        let a = t.life / t.max;
                        if ("bub" === t.k) {
                          let l = t.a * (a > 0.75 ? (1 - a) / 0.25 : 1);
                          ((e.strokeStyle = `rgba(200,235,255,${l.toFixed(3)})`),
                            (e.lineWidth = 1.5),
                            e.beginPath(),
                            e.arc(t.x, t.y, t.r, 0, 2 * Math.PI),
                            e.stroke(),
                            t.r > 3 &&
                              ((e.fillStyle = `rgba(232,246,255,${(0.7 * l).toFixed(3)})`),
                              e.fillRect(
                                Math.round(t.x - 0.4 * t.r),
                                Math.round(t.y - 0.5 * t.r),
                                1.5,
                                1.5,
                              )));
                        } else if ("suck" === t.k) {
                          let l = j(t.x, t.tx, a * a),
                            r = j(t.y, t.ty, a * a);
                          ((e.strokeStyle = `rgba(200,235,255,${(0.75 * (1 - a)).toFixed(3)})`),
                            (e.lineWidth = 1.2),
                            e.beginPath(),
                            e.arc(l, r, t.r * (1 - 0.5 * a), 0, 2 * Math.PI),
                            e.stroke());
                        } else if ("spine" === t.k) {
                          let l = t.hang ? 1 : a > 0.7 ? (1 - a) / 0.3 : 1,
                            r = Math.cos(t.rot),
                            s = Math.sin(t.rot);
                          e.globalAlpha = l;
                          let o = en ? 3 : 4,
                            n = Math.max(3, Math.round(t.len / o));
                          for (let a = 0; a < n; a++) {
                            let l = Math.round((t.x + r * a * o) / o) * o,
                              i = Math.round((t.y + s * a * o) / o) * o;
                            ((e.fillStyle =
                              a === n - 1
                                ? "#fff6d6"
                                : a < 1
                                  ? "#a87a2c"
                                  : "#f1d58c"),
                              e.fillRect(l, i, o, o));
                          }
                          e.globalAlpha = 1;
                        } else if ("burst" === t.k) {
                          let l = en ? 3 : 4,
                            r = t.reach * (1 - Math.pow(1 - a, 3)),
                            s = t.len * (1 - a),
                            o = Math.max(1, Math.ceil(s / l)),
                            n = Math.cos(t.angle),
                            i = Math.sin(t.angle);
                          ((e.globalAlpha = Math.pow(1 - a, 0.7)),
                            (e.fillStyle = t.col));
                          for (let a = 0; a <= o; a++) {
                            let d = r - s + (a / o) * s,
                              c = Math.max(
                                l,
                                Math.round((t.width * (1 - a / (o + 1))) / l) *
                                  l,
                              ),
                              h = Math.round((t.x + n * d - c / 2) / l) * l,
                              p = Math.round((t.y + i * d - c / 2) / l) * l;
                            e.fillRect(h, p, c, c);
                          }
                          e.globalAlpha = 1;
                        } else if ("spark" === t.k)
                          ((e.fillStyle = t.col.replace(
                            "A",
                            (1 - a).toFixed(3),
                          )),
                            e.fillRect(
                              Math.round(t.x),
                              Math.round(t.y),
                              t.s,
                              t.s,
                            ),
                            3 === t.s &&
                              a < 0.5 &&
                              (e.fillRect(
                                Math.round(t.x) - 3,
                                Math.round(t.y) + 1,
                                9,
                                1,
                              ),
                              e.fillRect(
                                Math.round(t.x) + 1,
                                Math.round(t.y) - 3,
                                1,
                                9,
                              )));
                        else if ("trail" === t.k) {
                          let l = 0.65 * Math.sin(a * Math.PI);
                          ((e.strokeStyle = `rgba(255,170,200,${l.toFixed(3)})`),
                            (e.lineWidth = 1.4),
                            e.beginPath(),
                            e.arc(t.x, t.y, 2.2, 0, 2 * Math.PI),
                            e.stroke());
                        }
                      }
                    })(F)),
                  "round" === J.mode &&
                    "round" === J.phase &&
                    ek.visible &&
                    n >= ea)
                ) {
                  e$ -= o;
                  let e = eP();
                  if (
                    e$ <= 0 &&
                    e &&
                    (null === J.holderSince || n >= J.holderSince)
                  ) {
                    e$ = 0.42;
                    let t = eS();
                    ej.push({
                      k: "trail",
                      sx: t.x,
                      sy: t.y,
                      x: t.x,
                      y: t.y,
                      tx: e.pos.x,
                      ty: e.pos.y - 0.5 * eu.spr * e.pos.k,
                      life: 0,
                      max: 1.1,
                    });
                  }
                }
                if (el) {
                  eA -= o;
                  let e = eM(el);
                  if (eA <= 0 && e) {
                    eA = 0.12;
                    for (let t = 0; t < 2; t++)
                      ((l = e.pos.x + P(-(0.6 * eu.spr), 0.6 * eu.spr)),
                        (r = e.pos.y - P(0, 1.2 * eu.spr)),
                        ej.push({
                          k: "spark",
                          x: l,
                          y: r,
                          vx: P(-20, 20),
                          vy: P(-50, -15),
                          life: 0,
                          max: P(0.8, 1.6),
                          col: "rgba(255,209,102,A)",
                          s: 0.3 > Math.random() ? 3 : 2,
                        }));
                    0.5 > Math.random() &&
                      eL(e.pos.x + P(-20, 20), e.pos.y - 10, {
                        r: P(1.5, 3),
                        a: 0.6,
                      });
                  }
                }
              },
              () => "round" === J.phase || "countdown" === J.phase,
            ),
            {
              sync(e) {
                let t = e.mode !== J.mode,
                  a =
                    e.players.length +
                      ("lobby" === e.mode ? e.openSeats : 0) !==
                    X.length,
                  l = "door" === J.mode,
                  r = "countdown" === e.phase && "countdown" !== J.phase;
                J = e;
                let s = Date.now(),
                  o = [...e.players].sort((e, t) => e.seat - t.seat),
                  n = o.findIndex((t) => t.id === e.meId),
                  i = n > 0 ? [...o.slice(n), ...o.slice(0, n)] : o,
                  d = new Set(i.map((e) => g[e.seat % g.length])),
                  h = g.filter((e) => !d.has(e)),
                  p = i.map((e) => ({
                    key: e.id,
                    p: e,
                    perch: g[e.seat % g.length],
                  }));
                if ("lobby" === e.mode)
                  for (let t = 0; t < e.openSeats; t++)
                    p.push({
                      key: "open:" + t,
                      p: null,
                      perch:
                        h[t % Math.max(1, h.length)] ?? g[p.length % g.length],
                    });
                let u = new Set(p.map((e) => e.key));
                for (let [e, t] of Q) u.has(e) || (t.el.remove(), Q.delete(e));
                let f = [];
                ((X = p.map((e) => {
                  let t = Q.get(e.key);
                  if (
                    (t &&
                      t.perch !== e.perch &&
                      ((t.perch = e.perch),
                      (t.perchImg.src = `${c}perch-${e.perch}.png`)),
                    !t)
                  ) {
                    var a, l;
                    let r;
                    ((a = e.key),
                      (l = e.perch),
                      ((r = document.createElement("div")).className =
                        "pf-seat"),
                      (r.innerHTML = `<div class="pf-seat-in"><div class="pf-body"><img class="pf-perch pf-smooth" src="${c}perch-${l}.png" alt=""><div class="pf-spr-wrap"><img class="pf-spr" alt=""></div></div><span class="pf-meter pf-seat-meter"></span><div class="pf-say ds-chip ds-px"></div><div class="pf-plate"><b class="pf-name"></b><div class="pf-row"><span class="pf-hearts"></span><span class="pf-elo"></span></div></div></div>`),
                      (t = {
                        key: a,
                        p: null,
                        perch: l,
                        el: r,
                        inEl: r.firstChild,
                        body: r.querySelector(".pf-body"),
                        perchImg: r.querySelector(".pf-perch"),
                        spr: r.querySelector(".pf-spr"),
                        say: r.querySelector(".pf-say"),
                        plate: r.querySelector(".pf-plate"),
                        name: r.querySelector(".pf-name"),
                        hearts: r.querySelector(".pf-hearts"),
                        meter: r.querySelector(".pf-meter"),
                        elo: r.querySelector(".pf-elo"),
                        pos: { x: eu.cx, y: eu.cy, k: 1 },
                        headY: 40,
                        sayUntil: 0,
                        rest: null,
                        outHold: !1,
                        heartPop: null,
                        heartPopUntil: 0,
                        spareUntil: 0,
                        gold: !1,
                        heartsKey: "",
                        meterKey: "",
                        eloKey: "",
                      }),
                      Q.set(e.key, t),
                      f.push(t));
                  }
                  return ((t.p = e.p), t);
                })),
                  t && _.classList.remove("settled"),
                  (t || a) &&
                    (em(), l && ((ek.x = eu.cx), (ek.y = eu.cy + 6))));
                let m = X.length;
                (X.forEach((e, t) => {
                  (eg(e, t, m), f.includes(e) && _.insertBefore(e.el, eN));
                }),
                  t &&
                    requestAnimationFrame(() =>
                      requestAnimationFrame(() => _.classList.add("settled")),
                    ),
                  (ek.sleep = "round" !== e.mode),
                  r && (ek.popV = 4),
                  "over" !== e.phase &&
                    (function () {
                      if (!el) return;
                      let e = eM(el);
                      (e && (e.el.classList.remove("win"), (e.gold = !1)),
                        (el = null),
                        (ek.override = null));
                    })(),
                  "round" !== e.mode && ((ek.visible = !0), (ea = 0)));
                let y = `${e.holderId}|${e.holderSince}`;
                if (y !== et) {
                  let t;
                  et = y;
                  let a =
                    ((t = (0x9e3779b9 ^ Math.floor(e.holderSince ?? 0)) >>> 0),
                    () => {
                      let e = (t = (t + 0x6d2b79f5) >>> 0);
                      return (
                        (e = Math.imul(e ^ (e >>> 15), 1 | e)),
                        (((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^
                          (e >>> 14)) >>>
                          0) /
                          0x100000000
                      );
                    });
                  ee = I.map((e) => e + (0.55 * a() - 0.25));
                }
                for (let e of X) ew(e, s);
              },
              relayout() {
                em();
              },
              pass(e, t, a) {
                D.invalidate();
                let r = eM(e);
                r &&
                  (eb(r, t.toLowerCase(), "ok", a),
                  (r.rest = { text: t.toLowerCase(), tier: a }),
                  (r.sayUntil = Date.now() + 1300),
                  B(1320, () => {
                    Date.now() >= r.sayUntil && ew(r, Date.now());
                  }),
                  eF(
                    r,
                    `<img src="${(0, l.seasonalKrillSprite)(`/tiers/${a}.png`)}" alt="">${p[a]}`,
                    h[a],
                  ),
                  ek.visible &&
                    (function () {
                      let e = eS(),
                        t = 1 === ek.face ? -1 : 1,
                        a = Math.cos(ek.rot),
                        l = Math.sin(ek.rot);
                      for (let r = 0; r < 16; r++) {
                        let r = t * P(40, 140),
                          s = P(-60, 10);
                        eL(e.x, e.y + P(-4, 4), {
                          vx: r * a - s * l,
                          vy: r * l + s * a,
                          r: P(1.5, 4.5),
                          max: P(1, 2.2),
                          drag: 2.4,
                        });
                      }
                    })(),
                  eI(0, !1),
                  (ek.popV -= 2),
                  (ek.spin = 1));
              },
              reject(e, t) {
                D.invalidate();
                let a = eM(e);
                ((ek.popV += 1.6),
                  a &&
                    (eb(a, t, "bad"),
                    e_(a.say, "ds-reject-shake"),
                    (a.sayUntil = Date.now() + 1400),
                    B(1420, () => {
                      Date.now() >= a.sayUntil && ew(a, Date.now());
                    })));
              },
              pop(e, t, a) {
                D.invalidate();
                let l = eM(e),
                  s = !!L.hang;
                ((ea = s ? 1 / 0 : Date.now() + (a ? 1100 : r.POP_FREEZE_MS)),
                  (function (e) {
                    let t = ek.x,
                      a = ek.y;
                    e_(C, "ds-shake");
                    let l = C.querySelector(".ds-crt");
                    (l && e_(l, "zap"),
                      (q.style.transition = "none"),
                      (q.style.background = "rgba(255,244,214,.55)"),
                      (q.style.opacity = ".5"),
                      requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                          ((q.style.transition = "opacity 380ms ease-out"),
                            (q.style.opacity = "0"));
                        }),
                      ),
                      (function (e, t, a, l) {
                        for (let r = 0; r < a; r++) {
                          let s = (r / a) * Math.PI * 2 + P(-0.12, 0.12),
                            o = P(160, 330) * (en ? 0.85 : 1.15);
                          ej.push({
                            k: "spine",
                            x: e,
                            y: t,
                            vx: Math.cos(s) * o,
                            vy: Math.sin(s) * o,
                            rot: s,
                            vr: P(-3, 3),
                            len: P(10, 16) * (en ? 1 : 1.4),
                            life: 0,
                            max: l ? 1e9 : P(2.4, 3.4),
                            hang: l,
                          });
                        }
                      })(t, a, en ? 26 : 34, e));
                    for (let l = 0; l < (en ? 26 : 36); l++) {
                      let l = P(0, 2 * Math.PI),
                        r = P(40, 200);
                      eL(t + 10 * Math.cos(l), a + 10 * Math.sin(l), {
                        vx: Math.cos(l) * r,
                        vy: Math.sin(l) * r - 20,
                        r: P(1.5, 5.5),
                        max: e ? P(6, 12) : P(1.6, 3.4),
                        drag: 2,
                      });
                    }
                    let r = eu.fs / 124;
                    for (let e = 0; e < 11; e++)
                      ej.push({
                        k: "burst",
                        x: t + P(-5, 5) * r,
                        y: a + P(-5, 5) * r,
                        angle: (e / 11) * Math.PI * 2 + P(-0.22, 0.22),
                        reach: P(38, 90) * r,
                        len: P(28, 48) * r,
                        width: P(7, 12) * r,
                        life: 0,
                        max: P(0.18, 0.3),
                        col: e % 3 == 0 ? "#f1d58c" : "#fff6d6",
                      });
                    ((ek.visible = !1), eI(0, !1), (ek.sleep = !1));
                  })(s),
                  er && clearTimeout(er),
                  (er = null),
                  s ||
                    (er = B(900, () => {
                      ((er = null),
                        "round" === J.mode && "round" === J.phase && ez());
                    })),
                  l &&
                    (eb(l, "", ""),
                    (l.sayUntil = 0),
                    l.el.classList.remove("hit", "recover"),
                    l.el.offsetWidth,
                    l.el.classList.add("hit"),
                    (l.heartPop = t),
                    (l.heartPopUntil = Date.now() + 1e3),
                    a
                      ? ((l.outHold = !0),
                        B(900, () => {
                          ((l.outHold = !1),
                            l.el.classList.remove("hit"),
                            ew(l, Date.now()));
                        }))
                      : s ||
                        B(r.POP_FREEZE_MS + 300, () => {
                          (l.el.classList.remove("hit"),
                            l.el.classList.add("recover"),
                            B(1e3, () => l.el.classList.remove("recover")));
                        })));
              },
              spare(e) {
                let t = eM(e);
                t &&
                  ((t.spareUntil = Date.now() + 700),
                  eF(t, "+1 ♥ SPARE LIFE", "#ff5d8f"),
                  B(720, () => ew(t, Date.now())));
              },
              join(e) {
                let a = eM(e);
                if (!a || !a.p) return;
                e_(a.el, "joining");
                let l = (0, t.getMascotCharacter)(a.p.character);
                eF(a, l.blub, l.color);
                for (let e = 0; e < 6; e++)
                  eL(a.pos.x + P(-14, 14), a.pos.y - 8, { r: P(1.5, 3.5) });
              },
              win(e, t) {
                (D.invalidate(), er && clearTimeout(er), (er = null));
                let a = () => {
                  D.invalidate();
                  let a = eM(e);
                  if (!a) return;
                  for (let t of ((el = e), ej))
                    "spine" === t.k &&
                      t.hang &&
                      ((t.hang = !1), (t.max = t.life + P(0.8, 1.6)));
                  ((ea = 0),
                    z.classList.remove("on"),
                    a.el.classList.remove("hit", "recover", "out"),
                    a.el.classList.add("win"),
                    (a.gold = !0),
                    ew(a, Date.now()),
                    ez(),
                    (ek.sleep = !1));
                  let l =
                    a.pos.x < eu.cx - 8 ? 1 : a.pos.x > eu.cx + 8 ? -1 : 0;
                  ((ek.override =
                    a.pos.y < eu.cy - 0.3 * eu.ry
                      ? {
                          x: a.pos.x + (eu.cx - a.pos.x) * 0.35,
                          y: a.pos.y + 0.62 * eu.fs,
                          face: a.pos.x > eu.cx + 8 ? 1 : -1,
                        }
                      : {
                          x: a.pos.x + l * eu.fs * 0.5,
                          y: a.pos.y - a.headY - 0.34 * eu.fs,
                          face: a.pos.x > eu.cx + 8 ? 1 : -1,
                        }),
                    t && ((ek.x = ek.override.x), (ek.y = ek.override.y)));
                };
                t ? a() : B(1200, a);
              },
              clearAnswers() {
                let e = Date.now();
                for (let t of X) ((t.rest = null), ew(t, e));
              },
              destroy() {
                for (let e of ((V = !0), U(), D.destroy(), Object.values(G)))
                  e.onload = null;
                for (let e of (removeEventListener("resize", ey),
                ex.disconnect(),
                Y))
                  clearTimeout(e);
                (Y.clear(),
                  (e.innerHTML = ""),
                  E.removeAttribute("data-short"),
                  E.removeAttribute("data-tight"));
              },
            }
          );
        },
        "feedMeter",
        0,
        function (e, t) {
          return [...e, { tier: t, amt: r.METER_BY_TIER[t] }];
        },
        "meterSegHex",
        0,
        y,
        "reconcileMeter",
        0,
        function (e, t, a = r.METER_FULL) {
          let l = Math.max(0, Math.min(a, t)),
            s = e.reduce((e, t) => e + t.amt, 0);
          if (s === l) return e;
          if (s < l) return [{ tier: null, amt: l - s }, ...e];
          let o = [],
            n = 0;
          for (let t = e.length - 1; t >= 0 && n < l; t--) {
            let a = Math.min(e[t].amt, l - n);
            (o.unshift({ tier: e[t].tier, amt: a }), (n += a));
          }
          return o;
        },
      ],
      861736,
    );
  },
  584956,
  (e) => {
    e.v({
      body: "PartyHowToPlay-module__VNfVIq__body",
      close: "PartyHowToPlay-module__VNfVIq__close",
      dialog: "PartyHowToPlay-module__VNfVIq__dialog",
      footer: "PartyHowToPlay-module__VNfVIq__footer",
      header: "PartyHowToPlay-module__VNfVIq__header",
      panel: "PartyHowToPlay-module__VNfVIq__panel",
      rules: "PartyHowToPlay-module__VNfVIq__rules",
    });
  },
  234339,
  (e) => {
    "use strict";
    var t = e.i(843476),
      a = e.i(271645),
      l = e.i(303823),
      r = e.i(846513),
      s = e.i(584956);
    e.s([
      "default",
      0,
      function ({ launcherClassName: e }) {
        let o = (0, a.useRef)(null),
          n = (0, a.useId)(),
          i = () => o.current?.close();
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)("button", {
              type: "button",
              className: e ?? "pf-howto-trigger",
              onClick: () => {
                o.current &&
                  !o.current.open &&
                  (o.current.showModal(), (0, l.notifyModalChange)());
              },
              "aria-haspopup": "dialog",
              children: "HOW TO PLAY",
            }),
            (0, t.jsx)("dialog", {
              ref: o,
              className: s.default.dialog,
              "aria-labelledby": n,
              onClose: l.notifyModalChange,
              onClick: (e) => {
                e.target === e.currentTarget && i();
              },
              children: (0, t.jsxs)("div", {
                className: s.default.panel,
                children: [
                  (0, t.jsxs)("header", {
                    className: s.default.header,
                    children: [
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("p", { children: "PUFFER PARTY" }),
                          (0, t.jsx)("h2", { id: n, children: "HOW TO PLAY" }),
                        ],
                      }),
                      (0, t.jsx)("button", {
                        type: "button",
                        className: s.default.close,
                        onClick: i,
                        "aria-label": "Close how to play",
                        children: "×",
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: s.default.body,
                    children: (0, t.jsxs)("ol", {
                      className: s.default.rules,
                      children: [
                        (0, t.jsx)("li", {
                          children:
                            "Answer the question before the puffer explodes on you.",
                        }),
                        (0, t.jsx)("li", {
                          children:
                            "Rarer answers get you closer to an extra heart.",
                        }),
                        (0, t.jsx)("li", {
                          children:
                            "No reusing answers for the current question.",
                        }),
                      ],
                    }),
                  }),
                  (0, t.jsx)("footer", {
                    className: `${r.default.actions} ${s.default.footer}`,
                    children: (0, t.jsx)("button", {
                      type: "button",
                      className: `btn-quiet ${r.default.dismiss}`,
                      onClick: i,
                      children: "GOT IT",
                    }),
                  }),
                ],
              }),
            }),
          ],
        });
      },
    ]);
  },
  886897,
  274588,
  (e) => {
    "use strict";
    function t(e, t, a) {
      let l = e?.players.find((e) => e.id === t);
      return e?.rated &&
        e.gameId &&
        l &&
        void 0 !== l.rating &&
        ["round", "over"].includes(e.phase) &&
        (l.alive || null !== l.place)
        ? { gameId: e.gameId, at: a }
        : null;
    }
    function a(e, t) {
      try {
        let a = JSON.parse(e ?? "[]");
        if (!Array.isArray(a)) return [];
        return a
          .filter(
            (e) =>
              !!e &&
              "string" == typeof e.gameId &&
              e.gameId.length < 200 &&
              "number" == typeof e.at &&
              e.at <= t &&
              e.at > t - 864e5,
          )
          .slice(-20);
      } catch {
        return [];
      }
    }
    e.s(
      [
        "parsePendingRatings",
        0,
        a,
        "pendingRatingFor",
        0,
        t,
        "resolvePendingRatings",
        0,
        function (e, t) {
          let a = new Map((t?.recent ?? []).map((e) => [e.gameId, e]));
          return {
            pending: e.filter((e) => !a.has(e.gameId)),
            settled: e.flatMap((e) =>
              a.has(e.gameId) ? [a.get(e.gameId)] : [],
            ),
          };
        },
      ],
      886897,
    );
    let l = "krillion:party:pending-ratings",
      r = [];
    function s() {
      try {
        return a(sessionStorage.getItem(l), Date.now());
      } catch {
        return a(JSON.stringify(r), Date.now());
      }
    }
    function o(e) {
      r = e;
      try {
        sessionStorage.setItem(l, JSON.stringify(e));
      } catch {}
    }
    e.s(
      [
        "loadPendingRatings",
        0,
        s,
        "rememberLeavingRating",
        0,
        function (e, a) {
          let l = t(e, a, Date.now());
          l && o([...s().filter((e) => e.gameId !== l.gameId), l].slice(-20));
        },
        "savePendingRatings",
        0,
        o,
      ],
      274588,
    );
  },
  889744,
  (e) => {
    "use strict";
    var t = e.i(843476),
      a = e.i(536484),
      l = e.i(235406),
      r = e.i(271645),
      s = e.i(986968),
      o = e.i(637812),
      n = e.i(415326),
      i = e.i(861736);
    let d = () => () => {},
      c = () => (0, o.loadStats)().maxStreak,
      h = {
        krill: "KRILL",
        schooler: "SCHOOLER",
        rare: "SQUID",
        deepcut: "ANGLER",
        "evil-krill": "EVIL",
        hackmanite: "HACKMANITE",
        "fossil-krill": "FOSSIL",
        "mantis-shrimp": "MANTIS",
        leviathan: "LEVIATHAN",
      };
    e.s([
      "IdentityFields",
      0,
      function ({
        name: e,
        onName: l,
        character: o,
        onCharacter: i,
        onEnter: p,
      }) {
        let u = (0, r.useSyncExternalStore)(d, c, () => 0);
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsxs)("label", {
              className: "pf-field",
              children: [
                (0, t.jsx)("span", {
                  className: "label",
                  children: "YOUR NAME",
                }),
                (0, t.jsx)("input", {
                  className: "ds-input",
                  type: "text",
                  value: e,
                  maxLength: n.MAX_NAME_LENGTH,
                  autoComplete: "nickname",
                  autoCapitalize: "off",
                  spellCheck: !1,
                  enterKeyHint: "go",
                  placeholder: "what the ring calls you",
                  onChange: (e) => l(e.target.value),
                  onKeyDown: (e) => {
                    "Enter" === e.key && p && (e.preventDefault(), p());
                  },
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "pf-keys",
              role: "group",
              "aria-label": "Your buddy",
              children: s.MASCOT_CHARACTERS.map((e) => {
                let l = e.unlockStreak > u;
                return (0, t.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "pf-key",
                    disabled: l,
                    "aria-pressed": l ? void 0 : o === e.id,
                    "aria-label": l
                      ? `${e.name}, unlocks at a ${e.unlockStreak}-day streak`
                      : e.name,
                    title: l ? `${e.unlockStreak}-day streak` : e.name,
                    onClick: () => i(e.id),
                    children: [
                      (0, t.jsx)(a.default, {
                        src: e.sprite,
                        alt: "",
                        draggable: !1,
                      }),
                      (0, t.jsx)("span", { children: h[e.id] }),
                      l &&
                        (0, t.jsxs)("small", {
                          children: [e.unlockStreak, "-day"],
                        }),
                    ],
                  },
                  e.id,
                );
              }),
            }),
          ],
        });
      },
      "PartyTitle",
      0,
      function () {
        return (0, t.jsxs)("div", {
          className: "pf-door-title",
          children: [
            (0, t.jsx)("div", {
              className: "ds-title",
              children: "KRILLION"
                .split("")
                .map((e, a) =>
                  (0, t.jsx)(
                    "span",
                    { style: { animationDelay: `${0.18 * a}s` }, children: e },
                    a,
                  ),
                ),
            }),
            (0, t.jsx)("h1", {
              className: "ds-tagline",
              children: "PUFFER PARTY",
            }),
            (0, t.jsx)("div", {
              className: "pf-lobby-sub",
              children: "pass the puffer · don't let it pop on you",
            }),
          ],
        });
      },
      "default",
      0,
      function ({ children: e }) {
        let a = (0, r.useRef)(null);
        return (
          (0, r.useEffect)(() => {
            let e = a.current;
            if (!e) return;
            let t = (0, i.createPufferEngine)(e);
            return (
              t.sync({
                mode: "door",
                phase: "door",
                players: [],
                meId: null,
                openSeats: 0,
                holderId: null,
                holderSince: null,
                maxLives: 2,
                meterTarget: n.METER_FULL,
                levelOverride: null,
              }),
              () => t.destroy()
            );
          }, []),
          (0, t.jsx)(l.default, {
            phase: "preview",
            railMode: "left",
            allowAdPreview: !0,
            keyboardBehavior: "resize",
            children: (0, t.jsxs)("div", {
              className: "ds-root pf-root",
              "data-phase": "preview",
              "data-mode": "door",
              "data-world": "puffer",
              children: [
                (0, t.jsxs)("div", {
                  className: "ds-stage",
                  children: [
                    (0, t.jsx)("div", { ref: a, className: "pf-world" }),
                    (0, t.jsx)("div", { className: "ds-crt" }),
                  ],
                }),
                e,
              ],
            }),
          })
        );
      },
    ]);
  },
  856838,
  (e) => {
    "use strict";
    var t = e.i(843476),
      a = e.i(314528),
      l = e.i(271645),
      r = e.i(618566),
      s = e.i(522016),
      o = e.i(415326),
      n = e.i(32358),
      i = e.i(886897),
      d = e.i(274588),
      c = e.i(912260),
      h = e.i(144252),
      p = e.i(889744),
      u = e.i(234339);
    let f = [
        {
          code: "KRLP",
          hostName: "INKJET",
          players: 4,
          maxPlayers: o.DEFAULT_SETTINGS.maxPlayers,
          phase: "lobby",
        },
        {
          code: "WXYZ",
          hostName: "LANTERNJAW",
          players: 6,
          maxPlayers: 6,
          phase: "round",
        },
        {
          code: "BQMN",
          hostName: "glubtron",
          players: 2,
          maxPlayers: 8,
          phase: "lobby",
        },
      ],
      m = {
        duel: "one on one",
        trio: "three at a table",
        party: "4 to 6 players",
        crowd: "8 to 10 players",
      },
      y = {
        rating: { rating: 1342, games: 7, wins: 3, peak: 1360, recent: [] },
        account: !1,
        merged: 0,
      },
      x = Array.from({ length: 63 }, (e, t) => ({
        ...f[t % f.length],
        code: `AA${String.fromCharCode(65 + Math.floor(t / 26))}${String.fromCharCode(65 + (t % 26))}`,
      })),
      g = "2 to 16 letters, numbers or spaces";
    function v(e, t) {
      return e instanceof h.PartyError
        ? 404 === e.status && t
          ? `no room ${t}`
          : 0 === e.status
            ? "no signal. try again"
            : e.message
        : "something went wrong";
    }
    function M(e, t) {
      let a = (0, h.seatedElsewhere)(e);
      return { msg: v(e, t), ...(a ? { room: a } : {}) };
    }
    function b({ failure: e, disabled: a = !1, onLeave: l }) {
      return (0, t.jsxs)("div", {
        className: "pf-err",
        children: [
          e.msg,
          e.room &&
            (0, t.jsxs)("button", {
              type: "button",
              className: "pf-confirm-leave",
              disabled: a,
              onClick: l,
              children: ["LEAVE ROOM ", e.room, " AND CONTINUE"],
            }),
        ],
      });
    }
    function w() {
      let e = (0, a.usePartyAdmin)(),
        v = (0, r.useSearchParams)().get("preview"),
        w = null !== v,
        N = (0, r.useRouter)(),
        k = (0, h.usePartyName)(),
        I = (0, c.usePreferences)(),
        [P, S] = (0, l.useState)(null),
        [j, L] = (0, l.useState)(null),
        E = (0, h.usePartyCharacter)(),
        C = P ?? k,
        T = j ?? E ?? I.character,
        R = (0, h.useQuickPlaySize)(),
        [$, A] = (0, l.useState)(null),
        [O, F] = (0, l.useState)(0),
        [_, z] = (0, l.useState)([]),
        H = w ? y : $,
        [q, D] = (0, l.useState)(!1),
        [U, K] = (0, l.useState)(""),
        [V, Y] = (0, l.useState)(null),
        [B, W] = (0, l.useState)(null),
        [G, Z] = (0, l.useState)(null),
        [J, Q] = (0, l.useState)(1),
        [X, ee] = (0, l.useState)(!1),
        [et, ea] = (0, l.useState)(!1),
        el = "rooms" === v ? x : f,
        er = w ? el.slice(0, J * o.PUBLIC_ROOM_PAGE_SIZE) : (G?.rooms ?? null),
        es = w ? el.length > J * o.PUBLIC_ROOM_PAGE_SIZE : !!G?.nextCursor;
      ((0, l.useEffect)(() => {
        if (w) return;
        (0, h.warmPartyIdentity)();
        let e = !0,
          t = !1,
          a = async () => {
            if (!t && !document.hidden) {
              ((t = !0), F((0, d.loadPendingRatings)().length));
              try {
                let t = await (0, h.myRating)();
                if (!e) return;
                A(t);
                let a = (0, i.resolvePendingRatings)(
                  (0, d.loadPendingRatings)(),
                  t?.rating ?? null,
                );
                ((0, d.savePendingRatings)(a.pending),
                  F(a.pending.length),
                  a.settled.length &&
                    z((e) =>
                      [...e, ...a.settled].filter(
                        (e, t, a) =>
                          a.findIndex((t) => t.gameId === e.gameId) === t,
                      ),
                    ));
              } catch {
              } finally {
                t = !1;
              }
            }
          };
        a();
        let l = setInterval(() => {
            let e = (0, d.loadPendingRatings)();
            (F(e.length), e.length && a());
          }, 5e3),
          r = () => {
            a();
          };
        return (
          window.addEventListener("focus", r),
          document.addEventListener("visibilitychange", r),
          () => {
            ((e = !1),
              clearInterval(l),
              window.removeEventListener("focus", r),
              document.removeEventListener("visibilitychange", r));
          }
        );
      }, [w]),
        (0, l.useEffect)(() => {
          let e;
          if (w) return;
          let t = !0,
            a = new AbortController(),
            l = async () => {
              try {
                let e = await (0, h.listRoomPages)(J, a.signal);
                if (!t) return;
                (Z(e), ea(!1));
              } catch {
                t && ea(!0);
              } finally {
                t && (ee(!1), (e = setTimeout(l, 5e3)));
              }
            };
          return (
            l(),
            () => {
              ((t = !1), a.abort(), clearTimeout(e));
            }
          );
        }, [w, J]));
      let eo = () => {
          let e = (0, o.normalizeName)(C);
          return (e || W({ where: "name", msg: g }), e);
        },
        en = async (e, t = !1) => {
          let a = eo();
          if (a && !V && !w) {
            (Y(e ? "rated" : "quick"), W(null));
            try {
              let l = await (0, h.quickPlay)({
                name: a,
                character: T,
                size: R,
                rated: e,
                ...(t ? { replace: t } : {}),
              });
              if (l.stay) throw Error("no seat");
              ((0, h.savePartyName)(a),
                (0, h.saveSeat)(l.code, {
                  playerId: l.playerId,
                  playerKey: l.playerKey,
                  name: a,
                  character: T,
                }),
                N.push(`/party/${l.code}`));
            } catch (t) {
              (W({ where: "quick", ask: { kind: "quick", rated: e }, ...M(t) }),
                Y(null));
            }
          }
        },
        ei = async (e = !1) => {
          let t = eo();
          if (t && !V && !w) {
            (Y("host"), W(null));
            try {
              let a = await (0, h.createRoom)({
                name: t,
                character: T,
                isPrivate: q,
                ...(e ? { replace: e } : {}),
              });
              ((0, h.savePartyName)(t),
                (0, h.saveSeat)(a.code, {
                  playerId: a.playerId,
                  playerKey: a.playerKey,
                  name: t,
                  character: T,
                }),
                N.push(`/party/${a.code}`));
            } catch (e) {
              (W({ where: "host", ask: { kind: "host" }, ...M(e) }), Y(null));
            }
          }
        },
        ed = async (e, t, a = !1) => {
          let l = (0, h.normalizeCode)(e);
          if (!l) return void W({ where: t, msg: "room codes are 4 letters" });
          if ((0, h.loadSeat)(l)) return void N.push(`/party/${l}`);
          let r = eo();
          if (r && !V && !w) {
            (Y(l), W(null));
            try {
              let e = await (0, h.joinRoom)(l, {
                name: r,
                character: T,
                ...(a ? { replace: a } : {}),
              });
              ((0, h.savePartyName)(r),
                (0, h.saveSeat)(l, {
                  playerId: e.playerId,
                  playerKey: e.playerKey,
                  name: r,
                  character: T,
                }),
                N.push(`/party/${l}`));
            } catch (e) {
              (W({
                where: t,
                ask: { kind: "join", code: l, where: t },
                ...M(e, l),
              }),
                Y(null));
            }
          }
        },
        ec = (e) =>
          B?.where === e
            ? (0, t.jsx)(b, {
                failure: B,
                disabled: !!V,
                onLeave: () => {
                  var e;
                  return (
                    (e = B.ask),
                    void (e?.kind === "quick"
                      ? en(e.rated, !0)
                      : e?.kind === "host"
                        ? ei(!0)
                        : e && ed(e.code, e.where, !0))
                  );
                },
              })
            : null;
      return (0, t.jsxs)("div", {
        className: "pf-door-cols",
        children: [
          (0, t.jsxs)("div", {
            className: "pf-door-col",
            children: [
              (0, t.jsxs)("div", {
                className: "pf-panel",
                children: [
                  (0, t.jsxs)("div", {
                    className: "pf-panel-heading",
                    children: [
                      (0, t.jsx)("h3", { children: "WHO'S PLAYING" }),
                      (0, t.jsx)(u.default, {}),
                    ],
                  }),
                  (0, t.jsx)(p.IdentityFields, {
                    name: C,
                    onName: (e) => {
                      (S(e), B?.where === "name" && W(null));
                    },
                    character: T,
                    onCharacter: (e) => {
                      (L(e), (0, h.savePartyCharacter)(e));
                    },
                    onEnter: () => en(!1),
                  }),
                  ec("name"),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "pf-panel pf-quick",
                children: [
                  (0, t.jsxs)("div", {
                    className: "pf-panel-heading",
                    children: [
                      (0, t.jsx)("h3", { children: "PLAY NOW" }),
                      H?.rating &&
                        (0, t.jsxs)("span", {
                          className: "pf-my-rating",
                          title: `${H.rating.games} rated ${1 === H.rating.games ? "game" : "games"} \xb7 ${H.rating.wins} ${1 === H.rating.wins ? "win" : "wins"} \xb7 best ${H.rating.peak}`,
                          children: [
                            "RATING ",
                            (0, t.jsx)("b", {
                              children: (0, n.formatRating)(H.rating.rating),
                            }),
                          ],
                        }),
                    ],
                  }),
                  (O > 0 || _.length > 0) &&
                    (0, t.jsxs)("div", {
                      className: "pf-rating-return",
                      role: "status",
                      children: [
                        _.map((e) =>
                          (0, t.jsxs)(
                            "div",
                            {
                              className: "pf-rating-change",
                              children: [
                                "Previous rated game: ",
                                (0, t.jsxs)("i", {
                                  className:
                                    e.delta > 0
                                      ? "up"
                                      : e.delta < 0
                                        ? "down"
                                        : void 0,
                                  children: [
                                    e.delta > 0
                                      ? `+${e.delta}`
                                      : e.delta < 0
                                        ? e.delta
                                        : "±0",
                                    " Elo",
                                  ],
                                }),
                              ],
                            },
                            e.gameId,
                          ),
                        ),
                        O > 0 &&
                          (0, t.jsx)("p", {
                            className: "pf-hint",
                            children:
                              "Updating your rating… Your Elo change will appear here.",
                          }),
                      ],
                    }),
                  (0, t.jsx)("div", {
                    className: "pf-sizes",
                    role: "radiogroup",
                    "aria-label": "Table size",
                    children: o.QUICK_PLAY_SIZES.map((e) =>
                      (0, t.jsx)(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": e === R,
                          className: "pf-size",
                          disabled: !!V,
                          onClick: () => (0, h.saveQuickPlaySize)(e),
                          children: o.QUICK_PLAY_TABLES[e].label,
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, t.jsx)("span", {
                    className: "pf-hint pf-size-hint",
                    children: m[R],
                  }),
                  (0, t.jsxs)("div", {
                    className: "pf-modes",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "pf-mode",
                        children: [
                          (0, t.jsx)("button", {
                            type: "button",
                            className: "ds-begin-btn",
                            disabled: !!V,
                            onClick: () => en(!0),
                            children:
                              "rated" === V
                                ? "FINDING…"
                                : (0, t.jsx)(t.Fragment, {
                                    children: "▶ RATED ◀",
                                  }),
                          }),
                          (0, t.jsx)("span", {
                            className: "pf-hint",
                            children: "near your rating · it moves",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "pf-mode pf-mode-casual",
                        children: [
                          (0, t.jsx)("button", {
                            type: "button",
                            className: "ds-begin-btn",
                            disabled: !!V,
                            onClick: () => en(!1),
                            children:
                              "quick" === V
                                ? "FINDING…"
                                : (0, t.jsx)(t.Fragment, {
                                    children: "QUICK PLAY",
                                  }),
                          }),
                          (0, t.jsx)("span", {
                            className: "pf-hint",
                            children: "unrated · just for fun",
                          }),
                        ],
                      }),
                    ],
                  }),
                  H?.rating &&
                    (0, t.jsx)("span", {
                      className: "pf-hint pf-rating-home",
                      children:
                        H.merged > 0
                          ? `${H.merged} ${1 === H.merged ? "game" : "games"} from this browser added to your Google account`
                          : H.account
                            ? "your rating is saved to your Google account"
                            : (0, t.jsxs)(t.Fragment, {
                                children: [
                                  "your rating is saved on this browser · ",
                                  (0, t.jsx)(s.default, {
                                    href: "/account",
                                    children: "sign in",
                                  }),
                                  " to keep it everywhere",
                                ],
                              }),
                    }),
                  ec("quick"),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "pf-panel pf-host-panel",
                children: [
                  (0, t.jsx)("h3", { children: "HOST" }),
                  (0, t.jsx)("button", {
                    type: "button",
                    className: "ds-begin-btn",
                    disabled: "host" === V,
                    onClick: () => ei(),
                    children:
                      "host" === V
                        ? "OPENING…"
                        : (0, t.jsx)(t.Fragment, {
                            children: "▼ HOST A ROOM ▼",
                          }),
                  }),
                  (0, t.jsxs)("div", {
                    className: "pf-host-row",
                    children: [
                      (0, t.jsx)("button", {
                        type: "button",
                        className: "pf-privacy",
                        "aria-pressed": q,
                        onClick: () => D((e) => !e),
                        children: q ? "PRIVATE · CODE ONLY" : "PUBLIC · LISTED",
                      }),
                      (0, t.jsx)("span", {
                        className: "pf-hint",
                        children: q
                          ? "friends join with the code"
                          : "anyone can join from the list",
                      }),
                    ],
                  }),
                  ec("host"),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "pf-panel",
                children: [
                  (0, t.jsx)("h3", { children: "JOIN BY CODE" }),
                  (0, t.jsxs)("div", {
                    className: "pf-code-row",
                    children: [
                      (0, t.jsx)("input", {
                        className: "ds-input",
                        type: "text",
                        value: U,
                        maxLength: 4,
                        autoComplete: "off",
                        autoCapitalize: "characters",
                        spellCheck: !1,
                        enterKeyHint: "go",
                        placeholder: "KRLP",
                        "aria-label": "Room code",
                        onChange: (e) =>
                          K(
                            e.target.value.toUpperCase().replace(/[^A-Z]/g, ""),
                          ),
                        onKeyDown: (e) => {
                          "Enter" === e.key &&
                            (e.preventDefault(), ed(U, "code"));
                        },
                      }),
                      (0, t.jsx)("button", {
                        type: "button",
                        className: "ds-dive-btn",
                        disabled: 4 !== U.length || !!V,
                        onClick: () => ed(U, "code"),
                        children: "JOIN",
                      }),
                    ],
                  }),
                  ec("code"),
                ],
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "pf-door-col",
            children: (0, t.jsxs)("div", {
              className: "pf-panel",
              children: [
                (0, t.jsxs)("h3", {
                  children: [
                    "PUBLIC ROOMS ",
                    er &&
                      er.length > 0 &&
                      (0, t.jsxs)("small", {
                        "aria-live": "polite",
                        children: ["SHOWING ", er.length],
                      }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "pf-rooms",
                  children: [
                    null === er &&
                      !et &&
                      (0, t.jsx)("div", {
                        className: "pf-empty",
                        children: "listening for rooms…",
                      }),
                    et &&
                      null === er &&
                      (0, t.jsx)("div", {
                        className: "pf-empty",
                        children: "can't reach the rooms right now",
                      }),
                    er &&
                      0 === er.length &&
                      (0, t.jsx)("div", {
                        className: "pf-empty",
                        children: "no open rooms right now. host one",
                      }),
                    er?.map((a) => {
                      let l = a.players >= a.maxPlayers;
                      return (0, t.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "pf-room",
                          disabled: (l && (!e || a.rated)) || !!V,
                          onClick: () => ed(a.code, "list"),
                          children: [
                            (0, t.jsx)("span", {
                              className: "c",
                              children: a.code,
                            }),
                            (0, t.jsx)("span", {
                              className: "h",
                              children: a.hostName,
                            }),
                            (0, t.jsxs)("span", {
                              className:
                                "s" + ("lobby" === a.phase ? "" : " playing"),
                              children: [
                                a.players,
                                "/",
                                a.maxPlayers,
                                " · ",
                                "lobby" === a.phase
                                  ? "IN THE LOBBY"
                                  : "PLAYING",
                              ],
                            }),
                            (0, t.jsx)("span", {
                              className: "go",
                              children:
                                V === a.code
                                  ? "…"
                                  : l
                                    ? e && !a.rated
                                      ? "WATCH ▸"
                                      : "FULL"
                                    : "JOIN ▸",
                            }),
                          ],
                        },
                        a.code,
                      );
                    }),
                  ],
                }),
                es &&
                  (0, t.jsx)("button", {
                    type: "button",
                    className: "pf-privacy pf-load-more",
                    disabled: X,
                    onClick: () => {
                      (w || ee(!0), Q((e) => e + 1));
                    },
                    children: X ? "LOADING…" : "LOAD MORE",
                  }),
                et &&
                  null !== er &&
                  (0, t.jsx)("div", {
                    className: "pf-err",
                    role: "status",
                    children: "Couldn't update the rooms. Retrying…",
                  }),
                ec("list"),
              ],
            }),
          }),
        ],
      });
    }
    e.s([
      "JoinError",
      0,
      b,
      "default",
      0,
      function () {
        return (0, t.jsx)(p.default, {
          children: (0, t.jsxs)("div", {
            className: "pf-door",
            children: [
              (0, t.jsx)(p.PartyTitle, {}),
              (0, t.jsx)("p", {
                className: "pf-door-description",
                children:
                  "Krillion's multiplayer category game. Name an answer and pass the puffer before it pops. Play with friends or join a public room. Last one floating wins.",
              }),
              (0, t.jsx)("div", { className: "pf-door-gap" }),
              (0, t.jsx)(l.Suspense, {
                fallback: (0, t.jsx)("p", {
                  className: "pf-door-description",
                  role: "status",
                  children: "Loading rooms…",
                }),
                children: (0, t.jsx)(w, {}),
              }),
            ],
          }),
        });
      },
      "errorText",
      0,
      v,
      "joinFailure",
      0,
      M,
      "nameHelp",
      0,
      g,
    ]);
  },
]);
