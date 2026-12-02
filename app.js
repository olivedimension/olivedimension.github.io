/* ============================================================
   app.js — renders the page from content.js.
   You shouldn't need to edit this to change what the site says.
   ============================================================ */

(function () {
  "use strict";

  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  let todoCount = 0;
  let hiddenCount = 0;

  /* "auto" = draft on file://, live anywhere served over http(s). */
  const IS_DRAFT =
    DRAFT_MODE === "auto" ? location.protocol === "file:" : !!DRAFT_MODE;

  const TODO_RE = /\[\[TODO:\s*([\s\S]*?)\]\]/g;
  const ONLY_TODO = /^\s*\[\[TODO:[\s\S]*?\]\]\s*$/;

  /* A field that is nothing but a placeholder. When live, these are
     omitted rather than published half-finished. */
  const isBlank = (s) => typeof s === "string" && ONLY_TODO.test(s);
  const drop = (s) => !IS_DRAFT && isBlank(s);

  const mark = (str) => {
    if (typeof str !== "string") return str;
    if (drop(str)) { hiddenCount++; return ""; }
    return str.replace(TODO_RE, (_, body) => {
      todoCount++;
      return '<span class="todo" title="Unresolved — fix in content.js">TODO: ' + body.trim() + "</span>";
    });
  };

  /* ---------- tabs ---------- */
  const TABS = [
    { id: "highlights", n: "01", label: "Highlights" },
    { id: "work",       n: "02", label: "Work" },
    { id: "about",      n: "03", label: "About Me" },
    { id: "journey",    n: "04", label: "My eCommerce Journey" },
    { id: "outside",    n: "05", label: "Outside Work" },
  ];
  const TAB_IDS = TABS.map((t) => t.id);

  /* ---------- variant ---------- */
  const params = new URLSearchParams(location.search);
  const key = (params.get("for") || "default").toLowerCase();
  const variant = Object.assign({}, VARIANTS.default, VARIANTS[key] || {});
  const isKnownVariant = key !== "default" && Object.prototype.hasOwnProperty.call(VARIANTS, key);

  /* Which tab opens first: URL hash wins, then the variant, then Highlights. */
  const hash = (location.hash || "").replace("#", "").toLowerCase();
  let activeTab =
    TAB_IDS.indexOf(hash) > -1 ? hash :
    (variant.tab && TAB_IDS.indexOf(variant.tab) > -1 ? variant.tab : "highlights");

  /* ---------- case study order ---------- */
  const byId = {};
  CASE_STUDIES.forEach((c) => (byId[c.id] = c));
  const hidden = new Set(variant.hide || []);
  let ordered = (variant.order || CASE_STUDIES.map((c) => c.id))
    .filter((id) => byId[id] && !hidden.has(id))
    .map((id) => byId[id]);
  CASE_STUDIES.forEach((c) => {
    if (!hidden.has(c.id) && !ordered.includes(c)) ordered.push(c);
  });

  /* ---------- theme ---------- */
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("ol-theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  const toggleTheme = () => {
    const now = root.getAttribute("data-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = now ? (now === "dark" ? "light" : "dark") : (prefersDark ? "light" : "dark");
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("ol-theme", next); } catch (e) {}
  };

  /* ---------- block renderer ---------- */
  function renderBlock(b) {
    /* when live, skip blocks whose whole content is a placeholder */
    if (!IS_DRAFT) {
      if ((b.t === "p" || b.t === "h" || b.t === "status") && isBlank(b.text)) { hiddenCount++; return null; }
      if (b.t === "decision" && isBlank(b.why) && isBlank(b.alt)) { hiddenCount++; return null; }
    }
    switch (b.t) {
      case "h": return el("h4", null, mark(b.text));
      case "p": return el("p", null, mark(b.text));
      case "ul": {
        const items = b.items.filter((i) => !drop(i));
        if (!items.length) { hiddenCount++; return null; }
        const ul = el("ul");
        items.forEach((i) => ul.appendChild(el("li", null, mark(i))));
        return ul;
      }
      case "quote": {
        const q = el("blockquote", "quote");
        q.appendChild(el("p", null, mark(b.text)));
        if (b.attr) q.appendChild(el("span", "attr mono", mark(b.attr)));
        return q;
      }
      case "decision": {
        const d = el("div", "decision");
        d.appendChild(el("span", "t", mark(b.title)));
        if (b.why && !drop(b.why)) d.appendChild(el("p", null, mark(b.why)));
        if (b.alt && !drop(b.alt)) d.appendChild(el("p", "alt", mark(b.alt)));
        return d;
      }
      case "outcome": {
        const o = el("div", "outcome");
        /* a stat whose LABEL is a placeholder has no meaning — drop it */
        const stats = (b.stats || []).filter((s) => !drop(s.label) && !drop(s.value));
        const items = (b.items || []).filter((i) => !drop(i));
        if (!stats.length && !items.length) { hiddenCount++; return null; }
        if (stats.length) {
          const grid = el("div", "outcome-stats");
          stats.forEach((s) => {
            const d = el("div");
            d.appendChild(el("span", "v", mark(s.value)));
            d.appendChild(el("span", "l mono", mark(s.label)));
            grid.appendChild(d);
          });
          o.appendChild(grid);
        }
        if (items.length) {
          const ul = el("ul");
          items.forEach((i) => ul.appendChild(el("li", null, mark(i))));
          o.appendChild(ul);
        }
        return o;
      }
      case "status": return el("div", "status-note", mark(b.text));
      case "tags": {
        const row = el("div", "chiprow");
        b.items.forEach((i) => row.appendChild(el("span", "tag", mark(i))));
        return row;
      }
      default: return el("p", null, mark(String(b.text || "")));
    }
  }

  /* ---------- tab switching ---------- */
  function showTab(id, push) {
    if (TAB_IDS.indexOf(id) < 0) id = "highlights";
    activeTab = id;
    TAB_IDS.forEach((t) => {
      const panel = document.getElementById("panel-" + t);
      const btn = document.getElementById("tab-" + t);
      if (panel) panel.classList.toggle("active", t === id);
      if (btn) btn.setAttribute("aria-selected", t === id ? "true" : "false");
    });
    if (push) {
      try { history.replaceState(null, "", "#" + id); } catch (e) { location.hash = id; }
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function openCase(caseId) {
    showTab("work", true);
    const card = document.getElementById(caseId);
    if (!card) return;
    if (!card.classList.contains("open")) card.querySelector(".case-head").click();
    setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }

  /* ---------- panel builders ---------- */

  function panelHighlights() {
    const p = el("div", "panel");
    p.id = "panel-highlights";

    const hero = el("section", "hero");
    const w = el("div", "wrap");

    if (variant.greeting) w.appendChild(el("span", "greeting", mark(variant.greeting)));

    /* name block and profile photo side by side */
    const top = el("div", "hero-top");
    const names = el("div", "hero-name");
    names.appendChild(el("h1", null, PROFILE.name));
    names.appendChild(el("p", "positioning", mark(PROFILE.positioning)));
    names.appendChild(el("p", "subline mono", mark(PROFILE.subline)));
    top.appendChild(names);

    if (PROFILE.photo && isBlank(PROFILE.photo)) {
      /* Placeholder slot: shown in draft, left out when live. */
      if (IS_DRAFT) {
        todoCount++;
        const fig = el("div", "avatar avatar-missing");
        fig.appendChild(el("span", "mono todo", "photo"));
        top.appendChild(fig);
      } else {
        hiddenCount++;
      }
    } else if (PROFILE.photo) {
      const fig = el("div", "avatar");
      const img = document.createElement("img");
      img.src = PROFILE.photo;
      img.alt = PROFILE.photoAlt || PROFILE.name;
      img.decoding = "async";
      img.addEventListener("error", () => fig.remove());
      fig.appendChild(img);
      top.appendChild(fig);
    }
    w.appendChild(top);

    w.appendChild(el("p", "lede", mark(variant.lede || LEDE)));

    const links = el("div", "hero-links");
    links.innerHTML =
      '<a class="btn primary" href="mailto:' + PROFILE.email + '">' + PROFILE.email + "</a>" +
      '<a class="btn" href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">' + PROFILE.linkedinLabel + "</a>" +
      /* only shown once PROFILE.resumeFile names a file that exists */
      (PROFILE.resumeFile
        ? '<a class="btn" href="' + PROFILE.resumeFile + '" target="_blank" rel="noopener">Résumé (PDF)</a>'
        : "");
    w.appendChild(links);

    const stats = el("div", "stats");
    STATS.forEach((s) => {
      const d = el("div");
      d.appendChild(el("span", "v", mark(s.value)));
      d.appendChild(el("span", "l mono", mark(s.label)));
      stats.appendChild(d);
    });
    w.appendChild(stats);
    hero.appendChild(w);
    p.appendChild(hero);

    /* highlight cards */
    const sec = el("section");
    const sw = el("div", "wrap");
    const sh = el("div", "sec-head");
    sh.appendChild(el("h2", null, "Selected highlights"));
    sh.appendChild(el("span", "count mono", ordered.length + " case studies in Work"));
    sw.appendChild(sh);

    const grid = el("div", "hl");
    (typeof HIGHLIGHTS !== "undefined" ? HIGHLIGHTS : []).forEach((h) => {
      if (hidden.has(h.goto)) return;
      const cs = byId[h.goto];
      const card = el("button", "hlcard");
      card.type = "button";
      card.appendChild(el("span", "l mono", mark(h.label)));
      card.appendChild(el("span", "t", mark(cs ? cs.title : h.goto)));
      card.appendChild(el("span", "x", mark(h.text)));
      card.appendChild(el("span", "go", "Read the case study →"));
      card.addEventListener("click", () => openCase(h.goto));
      grid.appendChild(card);
    });
    sw.appendChild(grid);
    sec.appendChild(sw);
    p.appendChild(sec);

    return p;
  }

  function panelWork() {
    const p = el("div", "panel");
    p.id = "panel-work";
    const sec = el("section");
    const w = el("div", "wrap");
    const h = el("div", "sec-head");
    h.appendChild(el("h2", null, "Selected work"));
    h.appendChild(el("span", "count mono", ordered.length + " case studies"));
    w.appendChild(h);

    ordered.forEach((c) => {
      const card = el("article", "case");
      card.id = c.id;

      const head = el("button", "case-head");
      head.type = "button";
      head.setAttribute("aria-expanded", "false");
      head.appendChild(el("span", "case-kicker mono", mark(c.kicker)));
      head.appendChild(el("h3", null, mark(c.title)));
      head.appendChild(el("p", "case-summary", mark(c.summary)));
      if (c.tags && c.tags.length) {
        const tr = el("div", "case-tags");
        c.tags.forEach((t) => tr.appendChild(el("span", "tag", t)));
        head.appendChild(tr);
      }
      const toggle = el("span", "case-toggle", "Read the case study →");
      head.appendChild(toggle);

      const body = el("div", "case-body");
      if (c.meta && c.meta.length) {
        const m = el("div", "meta");
        c.meta.forEach((x) => {
          /* a tile whose value is only a placeholder is left out live */
          if (drop(x.v)) { hiddenCount++; return; }
          const d = el("div");
          d.appendChild(el("span", "k mono", mark(x.k)));
          d.appendChild(el("span", "v", mark(x.v)));
          m.appendChild(d);
        });
        body.appendChild(m);
      }
      c.body.forEach((b) => { const n = renderBlock(b); if (n) body.appendChild(n); });

      head.addEventListener("click", () => {
        const open = card.classList.toggle("open");
        head.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.textContent = open ? "Collapse ↑" : "Read the case study →";
      });

      card.appendChild(head);
      card.appendChild(body);
      w.appendChild(card);
    });

    sec.appendChild(w);
    p.appendChild(sec);
    return p;
  }

  function panelAbout() {
    const p = el("div", "panel");
    p.id = "panel-about";
    const sec = el("section");
    const w = el("div", "wrap");

    const h = el("div", "sec-head");
    h.appendChild(el("h2", null, "About me"));
    w.appendChild(h);

    const intro = el("div", "block");
    (ABOUT.intro || []).forEach((t) => intro.appendChild(el("p", null, mark(t))));
    w.appendChild(intro);

    if (ABOUT.principles && ABOUT.principles.length) {
      const ph = el("div", "sec-head");
      ph.appendChild(el("h2", null, "How I work"));
      w.appendChild(ph);
      ABOUT.principles.forEach((pr) => {
        const d = el("div", "principle");
        d.appendChild(el("span", "t", mark(pr.title)));
        d.appendChild(el("p", null, mark(pr.text)));
        w.appendChild(d);
      });
    }

    [ABOUT.looking, ABOUT.personal].forEach((blk) => {
      if (!blk) return;
      if (drop(blk.text)) { hiddenCount++; return; }
      const bh = el("div", "sec-head");
      bh.appendChild(el("h2", null, mark(blk.heading)));
      w.appendChild(bh);
      const b = el("div", "block");
      b.appendChild(el("p", null, mark(blk.text)));
      w.appendChild(b);
    });

    const skh = el("div", "sec-head");
    skh.appendChild(el("h2", null, "Skills"));
    w.appendChild(skh);
    const sg = el("div", "skills");
    SKILLS.forEach((g) => {
      const row = el("div", "skillrow");
      row.appendChild(el("span", "mono", g.group));
      const chips = el("div", "chips");
      g.items.forEach((i) => chips.appendChild(el("span", "tag", mark(i))));
      row.appendChild(chips);
      sg.appendChild(row);
    });
    w.appendChild(sg);

    sec.appendChild(w);
    p.appendChild(sec);
    return p;
  }

  /* ---------- eCommerce journey drawings ----------
     Simple line drawings, 200×140. Strokes use currentColor so
     they follow light/dark mode; fills use palette tokens. */
  const ART = {
    store:
      '<svg viewBox="0 0 200 140" aria-hidden="true">' +
      '<line class="ground" x1="8" y1="120" x2="192" y2="120"/>' +
      '<rect class="ln" x="40" y="56" width="100" height="64"/>' +
      [0,1,2,3,4,5,6,7].map(function (i) {
        return '<rect class="' + (i % 2 ? "f-pink" : "f-aqua") + '" x="' + (34 + 14 * i) + '" y="40" width="14" height="16"/>';
      }).join("") +
      '<rect class="ln nofill" x="34" y="40" width="112" height="16"/>' +
      '<path class="ln nofill" d="M34 56' + [0,1,2,3,4,5,6,7].map(function () { return " q7 8 14 0"; }).join("") + '"/>' +
      '<rect class="ln f-ice" x="58" y="80" width="22" height="40"/>' +
      '<circle class="dot" cx="75" cy="101" r="1.8"/>' +
      '<rect class="ln f-ice" x="92" y="74" width="36" height="24"/>' +
      '<line class="ln" x1="110" y1="74" x2="110" y2="98"/>' +
      '<rect class="ln f-steel" x="148" y="98" width="24" height="22"/>' +
      '<rect class="ln f-steel" x="152" y="78" width="18" height="20"/>' +
      '<line class="ln" x1="160" y1="98" x2="160" y2="108"/>' +
      '<rect class="ln f-steel" x="12" y="100" width="20" height="20"/>' +
      '<line class="ln" x1="22" y1="100" x2="22" y2="109"/>' +
      '</svg>',

    marketplace:
      '<svg viewBox="0 0 200 140" aria-hidden="true">' +
      '<rect class="ln" x="34" y="18" width="156" height="110" rx="9"/>' +
      '<line class="ln" x1="34" y1="34" x2="190" y2="34"/>' +
      '<circle class="dot" cx="44" cy="26" r="2.4"/><circle class="dot" cx="52" cy="26" r="2.4"/><circle class="dot" cx="60" cy="26" r="2.4"/>' +
      '<rect class="ln f-ice" x="70" y="22" width="108" height="8" rx="4"/>' +
      [[46,42],[95,42],[144,42],[46,84],[95,84],[144,84]].map(function (c, i) {
        var fill = ["f-aqua","f-pink","f-ice"][i % 3];
        return '<rect class="ln" x="' + c[0] + '" y="' + c[1] + '" width="38" height="34" rx="4"/>' +
               '<rect class="' + fill + '" x="' + (c[0] + 5) + '" y="' + (c[1] + 5) + '" width="28" height="15" rx="2"/>' +
               '<line class="ln" x1="' + (c[0] + 5) + '" y1="' + (c[1] + 26) + '" x2="' + (c[0] + 24) + '" y2="' + (c[1] + 26) + '"/>';
      }).join("") +
      [48, 73, 98].map(function (y) {
        return '<line class="accent" x1="4" y1="' + y + '" x2="24" y2="' + y + '"/>' +
               '<path class="accent nofill" d="M18 ' + (y - 5) + ' L25 ' + y + ' L18 ' + (y + 5) + '"/>';
      }).join("") +
      '</svg>',

    feeds:
      '<svg viewBox="0 0 200 140" aria-hidden="true">' +
      '<rect class="ln" x="8" y="40" width="46" height="60" rx="4"/>' +
      '<rect class="f-cyan" x="9" y="41" width="44" height="10" rx="3"/>' +
      [60, 70, 80, 90].map(function (y) {
        return '<line class="ln" x1="15" y1="' + y + '" x2="47" y2="' + y + '"/>';
      }).join("") +
      '<line class="accent" x1="56" y1="70" x2="74" y2="70"/>' +
      '<path class="accent nofill" d="M68 64 L75 70 L68 76"/>' +
      [0,45,90,135].map(function (a) {
        return '<line class="tooth" x1="100" y1="46" x2="100" y2="94" transform="rotate(' + a + ' 100 70)"/>';
      }).join("") +
      '<circle class="ln f-aqua" cx="100" cy="70" r="18"/>' +
      '<circle class="ln f-ice" cx="100" cy="70" r="6"/>' +
      [24, 55, 85, 116].map(function (y, i) {
        var fill = ["f-aqua","f-pink","f-steel","f-ice"][i];
        return '<path class="accent nofill" d="M124 70 C142 70 140 ' + y + ' 158 ' + y + '"/>' +
               '<rect class="ln ' + fill + '" x="158" y="' + (y - 10) + '" width="34" height="20" rx="4"/>' +
               '<line class="ln" x1="165" y1="' + y + '" x2="185" y2="' + y + '"/>';
      }).join("") +
      '</svg>',
  };

  const ARROW =
    '<svg viewBox="0 0 40 24" aria-hidden="true"><line x1="2" y1="12" x2="34" y2="12"/><path d="M26 4 L36 12 L26 20"/></svg>';

  /* My eCommerce Journey: the drawn three-stage path, then the
     plain role list. Replaces the old paragraph-based Journey tab. */
  function panelJourney() {
    const p = el("div", "panel");
    p.id = "panel-journey";
    if (typeof JOURNEY_MAP === "undefined") return p;
    const sec = el("section");
    const w = el("div", "wrap");

    const h = el("div", "sec-head");
    h.appendChild(el("h2", null, mark(JOURNEY_MAP.heading || "My eCommerce journey")));
    w.appendChild(h);

    const flow = el("ol", "path-flow");
    (JOURNEY_MAP.stages || []).forEach((s, i) => {
      if (i > 0) {
        const arrow = el("li", "path-arrow", ARROW);
        arrow.setAttribute("aria-hidden", "true");
        flow.appendChild(arrow);
      }
      const card = el("li", "path-stage");
      card.appendChild(el("div", "path-art", ART[s.art] || ""));
      card.appendChild(el("span", "path-n mono", String(i + 1).padStart(2, "0")));
      card.appendChild(el("h3", null, mark(s.label)));
      card.appendChild(el("p", null, mark(s.text)));
      if (s.period || s.org) {
        card.appendChild(el("span", "path-when mono",
          mark([s.period, s.org].filter(Boolean).join(" · "))));
      }
      flow.appendChild(card);
    });
    w.appendChild(flow);

    /* full role list, for anyone who wants the plain record */
    const eh = el("div", "sec-head");
    eh.appendChild(el("h2", null, "Full record"));
    w.appendChild(eh);
    const list = el("div", "exp");
    EXPERIENCE.forEach((j) => {
      const r = el("div", "exprow");
      const left = el("div");
      left.appendChild(el("span", "t", mark(j.title)));
      left.appendChild(el("br"));
      left.appendChild(el("span", "o", mark(j.org)));
      if (j.note) left.appendChild(el("span", "n", mark(j.note)));
      r.appendChild(left);
      r.appendChild(el("span", "d mono", j.dates));
      list.appendChild(r);
    });
    EDUCATION.forEach((e) => {
      const r = el("div", "exprow");
      const left = el("div");
      left.appendChild(el("span", "t", mark(e.line)));
      r.appendChild(left);
      r.appendChild(el("span", "d mono", e.year));
      list.appendChild(r);
    });
    w.appendChild(list);

    sec.appendChild(w);
    p.appendChild(sec);
    return p;
  }

  /* ---------- Outside Work interest drawings ----------
     Same line style as the journey drawings: 120×100, strokes in
     currentColor, fills from the palette. Original, generic art. */
  const HOBBY_ART = {
    /* National flag of China: red field, one large star and four
       small stars on a 30×20 grid; each small star points at the
       large star's centre. */
    flag: (function () {
      var X = 30, Y = 16, U = 2.6; /* flag origin and grid unit */
      function star(cx, cy, r, toward) {
        var a0 = toward == null ? -Math.PI / 2
          : Math.atan2(toward[1] - cy, toward[0] - cx);
        var pts = [];
        for (var i = 0; i < 10; i++) {
          var rr = i % 2 ? r * 0.382 : r, ang = a0 + i * Math.PI / 5;
          pts.push((X + (cx + rr * Math.cos(ang)) * U).toFixed(2) + "," + (Y + (cy + rr * Math.sin(ang)) * U).toFixed(2));
        }
        return '<polygon class="cn-star" points="' + pts.join(" ") + '"/>';
      }
      var big = [5, 5];
      return '<svg viewBox="0 0 120 100" aria-hidden="true">' +
        '<line class="ln" x1="' + (X - 2) + '" y1="10" x2="' + (X - 2) + '" y2="94"/>' +
        '<circle class="ln f-ice" cx="' + (X - 2) + '" cy="9" r="3"/>' +
        '<rect class="cn-red" x="' + X + '" y="' + Y + '" width="' + (30 * U) + '" height="' + (20 * U) + '"/>' +
        star(5, 5, 3, null) +
        star(10, 2, 1, big) + star(12, 4, 1, big) + star(12, 7, 1, big) + star(10, 9, 1, big) +
        '<rect class="ln nofill" x="' + X + '" y="' + Y + '" width="' + (30 * U) + '" height="' + (20 * U) + '"/>' +
        '</svg>';
    })(),

    camera:
      '<svg viewBox="0 0 120 100" aria-hidden="true">' +
      '<rect class="ln" x="26" y="24" width="12" height="8" rx="2"/>' +
      '<rect class="ln" x="44" y="18" width="30" height="14" rx="3"/>' +
      '<rect class="ln f-ice" x="16" y="30" width="88" height="56" rx="9"/>' +
      '<circle class="ln f-aqua" cx="60" cy="58" r="20"/>' +
      '<circle class="ln f-steel" cx="60" cy="58" r="10"/>' +
      '<circle class="dot" cx="56" cy="54" r="2.4"/>' +
      '<rect class="f-pink" x="86" y="38" width="11" height="7" rx="1.5"/>' +
      '</svg>',

    writing:
      '<svg viewBox="0 0 120 100" aria-hidden="true">' +
      '<rect class="ln f-ice" x="20" y="12" width="60" height="78" rx="4"/>' +
      [24, 38, 52, 66, 80].map(function (y) { return '<circle class="ln" cx="20" cy="' + y + '" r="3"/>'; }).join("") +
      [30, 42, 54, 66].map(function (y, i) { return '<line class="ln" x1="32" y1="' + y + '" x2="' + (i === 3 ? 56 : 70) + '" y2="' + y + '"/>'; }).join("") +
      '<g transform="rotate(32 94 50)">' +
        '<rect class="ln f-pink" x="88" y="12" width="12" height="60" rx="3"/>' +
        '<rect class="ln f-cyan" x="88" y="12" width="12" height="13" rx="3"/>' +
        '<path class="ln f-ice" d="M88 72 L94 86 L100 72 Z"/>' +
      '</g>' +
      '</svg>',

    family:
      '<svg viewBox="0 0 120 100" aria-hidden="true">' +
      '<line class="ground" x1="10" y1="90" x2="110" y2="90"/>' +
      '<path class="f-pink" d="M60 18 c-4 -6 -12 -3 -10 4 c1 4 10 10 10 10 c0 0 9 -6 10 -10 c2 -7 -6 -10 -10 -4 z"/>' +
      '<circle class="ln f-ice" cx="36" cy="30" r="11"/>' +
      '<rect class="ln f-aqua" x="23" y="44" width="26" height="46" rx="11"/>' +
      '<line class="ln" x1="49" y1="62" x2="62" y2="66"/>' +
      '<circle class="ln f-ice" cx="72" cy="52" r="8"/>' +
      '<rect class="ln f-pink" x="62" y="63" width="20" height="27" rx="8"/>' +
      '<line class="ln" x1="82" y1="72" x2="91" y2="74"/>' +
      '<circle class="ln f-ice" cx="99" cy="60" r="6.5"/>' +
      '<rect class="ln f-steel" x="91" y="69" width="16" height="21" rx="7"/>' +
      '</svg>',

    manga:
      '<svg viewBox="0 0 120 100" aria-hidden="true">' +
      '<rect class="ln" x="12" y="10" width="96" height="80" rx="5"/>' +
      [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) {
        var r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        return '<line class="accent" x1="' + (56 + 17 * c).toFixed(1) + '" y1="' + (54 + 17 * s).toFixed(1) +
               '" x2="' + (56 + 33 * c).toFixed(1) + '" y2="' + (54 + 33 * s).toFixed(1) + '"/>';
      }).join("") +
      '<path class="ln f-pink" d="M56 38 Q59 51 72 54 Q59 57 56 70 Q53 57 40 54 Q53 51 56 38 Z"/>' +
      '<path class="ln f-cyan" d="M92 64 Q93 70 99 71 Q93 72 92 78 Q91 72 85 71 Q91 70 92 64 Z"/>' +
      '<ellipse class="ln f-ice" cx="88" cy="26" rx="14" ry="9"/>' +
      '<path class="ln f-ice" d="M80 32 L76 39 L85 34"/>' +
      '</svg>',
  };

  function panelOutside() {
    const p = el("div", "panel");
    p.id = "panel-outside";
    if (typeof OUTSIDE === "undefined") return p;

    const sec = el("section");
    const w = el("div", "wrap");

    const h = el("div", "sec-head");
    h.appendChild(el("h2", null, mark(OUTSIDE.heading || "Outside work")));
    w.appendChild(h);

    if (OUTSIDE.intro && !drop(OUTSIDE.intro)) w.appendChild(el("p", "throughline", mark(OUTSIDE.intro)));

    if (OUTSIDE.interests && OUTSIDE.interests.length) {
      const grid = el("ul", "interests");
      OUTSIDE.interests.forEach((it) => {
        const li = el("li", "interest");
        li.appendChild(el("div", "path-art interest-art", HOBBY_ART[it.icon] || ""));
        li.appendChild(el("h3", null, mark(it.label)));
        if (it.note && !drop(it.note)) li.appendChild(el("p", null, mark(it.note)));
        grid.appendChild(li);
      });
      w.appendChild(grid);
    }

    const photos = (OUTSIDE.photos || []).filter((x) => {
      if (!x || !x.src) return false;
      if (drop(x.src)) { hiddenCount++; return false; }
      return true;
    });
    if (photos.length) {
      const grid = el("div", "gallery");
      photos.forEach((ph) => {
        const fig = el("figure", "shot " + (ph.size || "normal"));

        /* Placeholder slot (draft only — dropped above when live). */
        if (isBlank(ph.src)) {
          todoCount++;
          fig.classList.add("missing");
          const slot = el("div", "shot-missing");
          slot.appendChild(el("span", "mono todo", "photo to add"));
          fig.appendChild(slot);
          if (ph.caption && !drop(ph.caption)) fig.appendChild(el("figcaption", null, mark(ph.caption)));
          grid.appendChild(fig);
          return;
        }

        const img = document.createElement("img");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = (ph.alt || "").replace(/\[\[TODO:[\s\S]*?\]\]/g, "");
        img.src = ph.src;

        /* If the file isn't there yet, show a labelled slot
           rather than a broken-image icon. */
        img.addEventListener("error", () => {
          fig.classList.add("missing");
          const ph2 = el("div", "shot-missing");
          ph2.appendChild(el("span", "mono", "image not found"));
          ph2.appendChild(el("code", null, ph.src));
          img.replaceWith(ph2);
        });

        fig.appendChild(img);
        if (ph.caption && !drop(ph.caption)) fig.appendChild(el("figcaption", null, mark(ph.caption)));
        grid.appendChild(fig);
      });
      w.appendChild(grid);
    }

    const notes = (OUTSIDE.notes || []).filter((n) => n && !(drop(n.k) && drop(n.v)));
    if (notes.length) {
      const list = el("div", "notes");
      notes.forEach((n) => {
        const row = el("div", "noterow");
        row.appendChild(el("span", "k mono", mark(n.k)));
        row.appendChild(el("span", "v", mark(n.v)));
        list.appendChild(row);
      });
      w.appendChild(list);
    }

    if (OUTSIDE.closer && !drop(OUTSIDE.closer)) w.appendChild(el("p", "closer", mark(OUTSIDE.closer)));

    sec.appendChild(w);
    p.appendChild(sec);
    return p;
  }

  /* ---------- LA sunset backdrop ----------
     Drawn here so it stays sharp and follows light/dark mode.
     Tall, skinny palms; a striped retro sun. Colours come from
     the --la-* tokens in styles.css. Decorative only. */
  function palm(x, base, h, lean, sc) {
    const tx = x + lean, ty = base - h;
    const wb = 11 * sc, wt = 5 * sc;
    let d = "M" + (x - wb / 2) + " " + base +
      " Q" + (x + lean * 0.35 - (wb + wt) / 4) + " " + (base - h / 2) + " " + (tx - wt / 2) + " " + ty +
      " L" + (tx + wt / 2) + " " + ty +
      " Q" + (x + lean * 0.35 + (wb + wt) / 4) + " " + (base - h / 2) + " " + (x + wb / 2) + " " + base + " Z";
    /* dead-frond skirt under the crown — the LA giveaway */
    let out = '<path d="' + d + '"/>' +
      '<ellipse cx="' + tx + '" cy="' + (ty + 13 * sc) + '" rx="' + (7 * sc) + '" ry="' + (16 * sc) + '"/>';
    [-150, -120, -92, -64, -36, -12, 12, 36, 64, 92, 120, 150].forEach(function (a) {
      const r = a * Math.PI / 180;
      const L = 58 * sc * (0.7 + 0.3 * Math.abs(Math.sin(r)));
      const ex = tx + L * Math.sin(r), ey = ty - L * Math.cos(r) + L * 0.45;
      const mx = (tx + ex) / 2, my = (ty + ey) / 2 - L * 0.28;
      const nx = -(ey - ty) / L, ny = (ex - tx) / L, w = 7 * sc;
      out += '<path d="M' + tx + " " + ty +
        " Q" + (mx + nx * w) + " " + (my + ny * w) + " " + ex + " " + ey +
        " Q" + (mx - nx * w) + " " + (my - ny * w) + " " + tx + " " + ty + ' Z"/>';
    });
    return out;
  }

  function laScene() {
    const H = 400; /* horizon */
    const stripes = [[318, 4], [342, 6], [362, 8], [380, 10], [394, 12]]
      .map(function (s) { return '<rect class="la-gap" x="900" y="' + s[0] + '" width="360" height="' + s[1] + '"/>'; }).join("");
    const palms = [
      [1225, H + 8, 300, -16, 0.95],
      [1290, H + 8, 345, 12, 1.0],
      [1385, H + 8, 270, 30, 0.9],
    ].map(function (p) { return palm.apply(null, p); }).join("");
    const far = [[790, 70, 4], [828, 92, -3], [1100, 60, 3], [1150, 78, -2], [1440, 85, -4]]
      .map(function (p) { return palm(p[0], H + 2, p[1], p[2], 0.32); }).join("");
    return (
      '<svg viewBox="0 0 1440 480" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<linearGradient id="la-sky" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" class="la-s0"/><stop offset="0.38" class="la-s1"/>' +
          '<stop offset="0.72" class="la-s2"/><stop offset="0.84" class="la-s3"/></linearGradient>' +
        '<linearGradient id="la-sun" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" class="la-sun0"/><stop offset="1" class="la-sun1"/></linearGradient>' +
        '<linearGradient id="la-fade" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" class="la-f0"/><stop offset="1" class="la-f1"/></linearGradient>' +
        '<clipPath id="la-sunclip"><rect x="0" y="0" width="1440" height="' + H + '"/></clipPath>' +
        '<clipPath id="la-disc"><circle cx="1080" cy="' + H + '" r="150"/></clipPath>' +
      '</defs>' +
      '<rect width="1440" height="480" fill="url(#la-sky)"/>' +
      '<g clip-path="url(#la-sunclip)"><circle cx="1080" cy="' + H + '" r="150" fill="url(#la-sun)"/>' +
      '<g clip-path="url(#la-disc)">' + stripes + '</g></g>' +
      '<g class="la-far">' + far + '</g>' +
      '<g class="la-palm">' + palms + '</g>' +
      '<rect y="' + (H - 6) + '" width="1440" height="' + (480 - H + 6) + '" fill="url(#la-fade)"/>' +
      '</svg>'
    );
  }

  /* ---------- build ---------- */
  function build() {
    const app = document.getElementById("app");
    const sky = el("div", "la-scene", laScene());
    sky.setAttribute("aria-hidden", "true");
    document.body.insertBefore(sky, app);

    /* top bar + tabs */
    const bar = el("header", "topbar");
    const barIn = el("div", "topbar-in");
    barIn.appendChild(el("span", "who", PROFILE.name + ' <span class="dot">·</span>'));
    const right = el("div", "right");
    const mailLink = el("a", "mono");
    mailLink.href = "mailto:" + PROFILE.email;
    mailLink.textContent = "Contact";
    right.appendChild(mailLink);
    const tbtn = el("button", "theme-btn", "theme");
    tbtn.type = "button";
    tbtn.addEventListener("click", toggleTheme);
    right.appendChild(tbtn);
    barIn.appendChild(right);
    bar.appendChild(barIn);

    const tabsRow = el("div", "tabs");
    tabsRow.setAttribute("role", "tablist");
    TABS.forEach((t) => {
      const b = el("button", "tab",
        t.label);
      b.type = "button";
      b.id = "tab-" + t.id;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", "false");
      b.addEventListener("click", () => showTab(t.id, true));
      tabsRow.appendChild(b);
    });
    bar.appendChild(tabsRow);
    app.appendChild(bar);
    /* top bar is see-through over the sunset, solid once scrolled */
    const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    app.appendChild(panelHighlights());
    app.appendChild(panelWork());
    app.appendChild(panelAbout());
    app.appendChild(panelJourney());
    app.appendChild(panelOutside());

    /* footer */
    const f = el("footer");
    const fw = el("div", "wrap");
    fw.appendChild(el("p", null,
      '<a href="mailto:' + PROFILE.email + '">' + PROFILE.email + "</a> &nbsp;·&nbsp; " +
      '<a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">' + PROFILE.linkedinLabel + "</a>"));
    fw.appendChild(el("p", "foot-note", FOOTNOTE));
    f.appendChild(fw);
    app.appendChild(f);

    showTab(activeTab, false);

    window.addEventListener("hashchange", () => {
      const h = (location.hash || "").replace("#", "").toLowerCase();
      if (TAB_IDS.indexOf(h) > -1 && h !== activeTab) showTab(h, false);
    });

    /* TODO badge — jumps across tabs */
    if (todoCount > 0) {
      const badge = el("button", "todo-badge", todoCount + " unresolved — click to jump");
      badge.type = "button";
      let idx = 0;
      badge.addEventListener("click", () => {
        const all = Array.prototype.slice.call(document.querySelectorAll(".todo"));
        if (!all.length) return;
        const target = all[idx % all.length];
        idx++;
        const panel = target.closest(".panel");
        if (panel) showTab(panel.id.replace("panel-", ""), true);
        const card = target.closest(".case");
        if (card && !card.classList.contains("open")) card.querySelector(".case-head").click();
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      });
      document.body.appendChild(badge);
    }

    if (!IS_DRAFT) document.body.classList.add("live");
    if (!IS_DRAFT) {
      console.info("[portfolio] Live mode: fields that are still only a placeholder " +
        "are left out of the page. Open index.html from your machine to see them.");
    }
    if (!IS_DRAFT && todoCount > 0) {
      console.warn("[portfolio] " + todoCount + " placeholder(s) sit INSIDE otherwise-written text " +
        "and are rendering in red on the live page. Fix these in content.js.");
    }
    if (key !== "default" && !isKnownVariant) {
      console.warn('[portfolio] No variant named "' + key + '" in content.js — showing the default.');
    }

    document.title = PROFILE.name + " — " + PROFILE.positioning;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
