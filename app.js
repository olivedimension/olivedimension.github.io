/* ============================================================
   app.js — renders the page from content.js.
   You shouldn't need to edit this to change what the site says.
   Layout follows the Dec 2026 Claude Design redesign.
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

  /* "Selected highlights" → "Selected<br>highlights" for the big headings */
  const breakLast = (s) => {
    const i = s.lastIndexOf(" ");
    return i < 0 ? s : s.slice(0, i) + "<br>" + s.slice(i + 1);
  };
  const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const word = (n) => WORDS[n] || String(n);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>';
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  const WAVE = '<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 50 C 180 0 360 0 540 40 S 900 100 1080 50 S 1320 10 1440 40 L1440 90 L0 90 Z"/></svg>';

  const SCENE_DESK = "<svg viewBox=\"0 0 1440 760\" preserveAspectRatio=\"xMaxYMax slice\" aria-hidden=\"true\" focusable=\"false\" ><defs><linearGradient id=\"wsky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--s0);\"></stop><stop offset=\"0.38\" style=\"stop-color: var(--s1);\"></stop><stop offset=\"0.68\" style=\"stop-color: var(--s2);\"></stop><stop offset=\"0.84\" style=\"stop-color: var(--s3);\"></stop><stop offset=\"1\" style=\"stop-color: var(--bg);\"></stop></linearGradient><linearGradient id=\"wsun\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--sun0);\"></stop><stop offset=\"1\" style=\"stop-color: var(--sun1);\"></stop></linearGradient><clipPath id=\"wh\"><rect x=\"0\" y=\"0\" width=\"1440\" height=\"640\"></rect></clipPath><clipPath id=\"wd\"><circle cx=\"1030\" cy=\"640\" r=\"210\"></circle></clipPath></defs><rect width=\"1440\" height=\"760\" fill=\"url(#wsky)\"></rect><g clip-path=\"url(#wh)\"><circle cx=\"1030\" cy=\"640\" r=\"210\" fill=\"url(#wsun)\"></circle><g clip-path=\"url(#wd)\" style=\"fill: var(--s3);\"><rect x=\"820\" y=\"525.2\" width=\"420\" height=\"5.6\"></rect><rect x=\"820\" y=\"558.8\" width=\"420\" height=\"8.4\"></rect><rect x=\"820\" y=\"586.8\" width=\"420\" height=\"11.2\"></rect><rect x=\"820\" y=\"612.0\" width=\"420\" height=\"14.0\"></rect><rect x=\"820\" y=\"631.6\" width=\"420\" height=\"16.8\"></rect></g></g><g style=\"fill: var(--far);\"><path d=\"M870.0 560.0Q861.7 565.8 860.5 584.9Q868.8 568.5 870.0 560.0ZM870.0 560.0Q878.3 565.8 879.5 584.9Q871.2 568.5 870.0 560.0ZM870.0 560.0Q858.2 561.8 851.5 580.3Q863.3 566.5 870.0 560.0ZM870.0 560.0Q881.8 561.8 888.5 580.3Q876.7 566.5 870.0 560.0ZM870.0 560.0Q857.6 556.5 847.7 570.8Q860.2 561.8 870.0 560.0ZM870.0 560.0Q882.4 556.5 892.3 570.8Q879.8 561.8 870.0 560.0ZM870.0 560.0Q860.3 551.7 850.6 560.3Q860.3 556.5 870.0 560.0ZM870.0 560.0Q879.7 551.7 889.4 560.3Q879.7 556.5 870.0 560.0ZM870.0 560.0Q865.2 549.5 858.5 553.0Q863.3 552.6 870.0 560.0ZM870.0 560.0Q874.8 549.5 881.5 553.0Q876.7 552.6 870.0 560.0ZM870.0 560.0Q869.7 550.2 866.5 551.0Q866.8 551.3 870.0 560.0ZM870.0 560.0Q870.3 550.2 873.5 551.0Q873.2 551.3 870.0 560.0ZM868.8 560.0L871.2 560.0L874.4 640.0L869.6 640.0Z\"></path><path d=\"M905.0 540.0Q896.7 545.8 895.5 564.9Q903.8 548.5 905.0 540.0ZM905.0 540.0Q913.3 545.8 914.5 564.9Q906.2 548.5 905.0 540.0ZM905.0 540.0Q893.2 541.8 886.5 560.3Q898.3 546.5 905.0 540.0ZM905.0 540.0Q916.8 541.8 923.5 560.3Q911.7 546.5 905.0 540.0ZM905.0 540.0Q892.6 536.5 882.7 550.8Q895.2 541.8 905.0 540.0ZM905.0 540.0Q917.4 536.5 927.3 550.8Q914.8 541.8 905.0 540.0ZM905.0 540.0Q895.3 531.7 885.6 540.3Q895.3 536.5 905.0 540.0ZM905.0 540.0Q914.7 531.7 924.4 540.3Q914.7 536.5 905.0 540.0ZM905.0 540.0Q900.2 529.5 893.5 533.0Q898.3 532.6 905.0 540.0ZM905.0 540.0Q909.8 529.5 916.5 533.0Q911.7 532.6 905.0 540.0ZM905.0 540.0Q904.7 530.2 901.5 531.0Q901.8 531.3 905.0 540.0ZM905.0 540.0Q905.3 530.2 908.5 531.0Q908.2 531.3 905.0 540.0ZM903.8 540.0L906.2 540.0L905.4 640.0L900.6 640.0Z\"></path></g><g style=\"fill: var(--palm);\"><path d=\"M1230.0 250.0Q1206.6 266.5 1203.2 320.6Q1226.6 274.1 1230.0 250.0ZM1230.0 250.0Q1253.4 266.5 1256.8 320.6Q1233.4 274.1 1230.0 250.0ZM1230.0 250.0Q1196.5 255.2 1177.5 307.5Q1211.0 268.4 1230.0 250.0ZM1230.0 250.0Q1263.5 255.2 1282.5 307.5Q1249.0 268.4 1230.0 250.0ZM1230.0 250.0Q1194.8 240.0 1166.9 280.6Q1202.2 255.2 1230.0 250.0ZM1230.0 250.0Q1265.2 240.0 1293.1 280.6Q1257.8 255.2 1230.0 250.0ZM1230.0 250.0Q1202.4 226.4 1175.0 250.7Q1202.6 240.1 1230.0 250.0ZM1230.0 250.0Q1257.6 226.4 1285.0 250.7Q1257.4 240.1 1230.0 250.0ZM1230.0 250.0Q1216.5 220.1 1197.5 230.1Q1211.0 229.1 1230.0 250.0ZM1230.0 250.0Q1243.5 220.1 1262.5 230.1Q1249.0 229.1 1230.0 250.0ZM1230.0 250.0Q1229.0 222.3 1220.0 224.6Q1221.0 225.4 1230.0 250.0ZM1230.0 250.0Q1231.0 222.3 1240.0 224.6Q1239.0 225.4 1230.0 250.0ZM1226.4 250.0L1233.6 250.0L1257.2 650.0L1242.8 650.0Z\"></path><path d=\"M1320.0 210.0Q1296.6 226.5 1293.2 280.6Q1316.6 234.1 1320.0 210.0ZM1320.0 210.0Q1343.4 226.5 1346.8 280.6Q1323.4 234.1 1320.0 210.0ZM1320.0 210.0Q1286.5 215.2 1267.5 267.5Q1301.0 228.4 1320.0 210.0ZM1320.0 210.0Q1353.5 215.2 1372.5 267.5Q1339.0 228.4 1320.0 210.0ZM1320.0 210.0Q1284.8 200.0 1256.9 240.6Q1292.2 215.2 1320.0 210.0ZM1320.0 210.0Q1355.2 200.0 1383.1 240.6Q1347.8 215.2 1320.0 210.0ZM1320.0 210.0Q1292.4 186.4 1265.0 210.7Q1292.6 200.1 1320.0 210.0ZM1320.0 210.0Q1347.6 186.4 1375.0 210.7Q1347.4 200.1 1320.0 210.0ZM1320.0 210.0Q1306.5 180.1 1287.5 190.1Q1301.0 189.1 1320.0 210.0ZM1320.0 210.0Q1333.5 180.1 1352.5 190.1Q1339.0 189.1 1320.0 210.0ZM1320.0 210.0Q1319.0 182.3 1310.0 184.6Q1311.0 185.4 1320.0 210.0ZM1320.0 210.0Q1321.0 182.3 1330.0 184.6Q1329.0 185.4 1320.0 210.0ZM1316.4 210.0L1323.6 210.0L1315.2 650.0L1300.8 650.0Z\"></path><path d=\"M1420.0 280.0Q1396.6 296.5 1393.2 350.6Q1416.6 304.1 1420.0 280.0ZM1420.0 280.0Q1443.4 296.5 1446.8 350.6Q1423.4 304.1 1420.0 280.0ZM1420.0 280.0Q1386.5 285.2 1367.5 337.5Q1401.0 298.4 1420.0 280.0ZM1420.0 280.0Q1453.5 285.2 1472.5 337.5Q1439.0 298.4 1420.0 280.0ZM1420.0 280.0Q1384.8 270.0 1356.9 310.6Q1392.2 285.2 1420.0 280.0ZM1420.0 280.0Q1455.2 270.0 1483.1 310.6Q1447.8 285.2 1420.0 280.0ZM1420.0 280.0Q1392.4 256.4 1365.0 280.7Q1392.6 270.1 1420.0 280.0ZM1420.0 280.0Q1447.6 256.4 1475.0 280.7Q1447.4 270.1 1420.0 280.0ZM1420.0 280.0Q1406.5 250.1 1387.5 260.1Q1401.0 259.1 1420.0 280.0ZM1420.0 280.0Q1433.5 250.1 1452.5 260.1Q1439.0 259.1 1420.0 280.0ZM1420.0 280.0Q1419.0 252.3 1410.0 254.6Q1411.0 255.4 1420.0 280.0ZM1420.0 280.0Q1421.0 252.3 1430.0 254.6Q1429.0 255.4 1420.0 280.0ZM1416.4 280.0L1423.6 280.0L1402.2 650.0L1387.8 650.0Z\"></path></g></svg>";
  const SCENE_PHONE = "<svg viewBox=\"0 0 390 300\" preserveAspectRatio=\"xMaxYMax slice\" aria-hidden=\"true\" focusable=\"false\" ><defs><linearGradient id=\"qsky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--s0);\"></stop><stop offset=\"0.38\" style=\"stop-color: var(--s1);\"></stop><stop offset=\"0.68\" style=\"stop-color: var(--s2);\"></stop><stop offset=\"0.84\" style=\"stop-color: var(--s3);\"></stop><stop offset=\"1\" style=\"stop-color: var(--bg);\"></stop></linearGradient><linearGradient id=\"qsun\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--sun0);\"></stop><stop offset=\"1\" style=\"stop-color: var(--sun1);\"></stop></linearGradient><clipPath id=\"qh\"><rect x=\"0\" y=\"0\" width=\"390\" height=\"250\"></rect></clipPath><clipPath id=\"qd\"><circle cx=\"300\" cy=\"250\" r=\"80\"></circle></clipPath></defs><rect width=\"390\" height=\"300\" fill=\"url(#qsky)\"></rect><g clip-path=\"url(#qh)\"><circle cx=\"300\" cy=\"250\" r=\"80\" fill=\"url(#qsun)\"></circle><g clip-path=\"url(#qd)\" style=\"fill: var(--s3);\"><rect x=\"220\" y=\"206.3\" width=\"160\" height=\"2.1\"></rect><rect x=\"220\" y=\"219.1\" width=\"160\" height=\"3.2\"></rect><rect x=\"220\" y=\"229.7\" width=\"160\" height=\"4.3\"></rect><rect x=\"220\" y=\"239.3\" width=\"160\" height=\"5.3\"></rect><rect x=\"220\" y=\"246.8\" width=\"160\" height=\"6.4\"></rect></g></g><g style=\"fill: var(--far);\"><path d=\"M196.0 200.0Q190.5 203.9 189.7 216.6Q195.2 205.7 196.0 200.0ZM196.0 200.0Q201.5 203.9 202.3 216.6Q196.8 205.7 196.0 200.0ZM196.0 200.0Q188.1 201.2 183.7 213.5Q191.5 204.3 196.0 200.0ZM196.0 200.0Q203.9 201.2 208.3 213.5Q200.5 204.3 196.0 200.0ZM196.0 200.0Q187.7 197.6 181.2 207.2Q189.4 201.2 196.0 200.0ZM196.0 200.0Q204.3 197.6 210.8 207.2Q202.6 201.2 196.0 200.0ZM196.0 200.0Q189.5 194.4 183.1 200.2Q189.6 197.7 196.0 200.0ZM196.0 200.0Q202.5 194.4 208.9 200.2Q202.4 197.7 196.0 200.0ZM196.0 200.0Q192.8 193.0 188.4 195.3Q191.5 195.1 196.0 200.0ZM196.0 200.0Q199.2 193.0 203.6 195.3Q200.5 195.1 196.0 200.0ZM196.0 200.0Q195.8 193.5 193.6 194.0Q193.9 194.2 196.0 200.0ZM196.0 200.0Q196.2 193.5 198.4 194.0Q198.1 194.2 196.0 200.0ZM195.1 200.0L196.9 200.0L199.8 252.0L196.2 252.0Z\"></path></g><g style=\"fill: var(--palm);\"><path d=\"M334.0 120.0Q324.4 126.8 323.0 149.1Q332.6 129.9 334.0 120.0ZM334.0 120.0Q343.6 126.8 345.0 149.1Q335.4 129.9 334.0 120.0ZM334.0 120.0Q320.2 122.1 312.4 143.7Q326.2 127.6 334.0 120.0ZM334.0 120.0Q347.8 122.1 355.6 143.7Q341.8 127.6 334.0 120.0ZM334.0 120.0Q319.5 115.9 308.0 132.6Q322.5 122.2 334.0 120.0ZM334.0 120.0Q348.5 115.9 360.0 132.6Q345.5 122.2 334.0 120.0ZM334.0 120.0Q322.6 110.3 311.3 120.3Q322.7 115.9 334.0 120.0ZM334.0 120.0Q345.4 110.3 356.7 120.3Q345.3 115.9 334.0 120.0ZM334.0 120.0Q328.4 107.7 320.6 111.8Q326.2 111.4 334.0 120.0ZM334.0 120.0Q339.6 107.7 347.4 111.8Q341.8 111.4 334.0 120.0ZM334.0 120.0Q333.6 108.6 329.9 109.5Q330.3 109.9 334.0 120.0ZM334.0 120.0Q334.4 108.6 338.1 109.5Q337.7 109.9 334.0 120.0ZM332.2 120.0L335.8 120.0L343.6 258.0L336.4 258.0Z\"></path><path d=\"M378.0 150.0Q368.4 156.8 367.0 179.1Q376.6 159.9 378.0 150.0ZM378.0 150.0Q387.6 156.8 389.0 179.1Q379.4 159.9 378.0 150.0ZM378.0 150.0Q364.2 152.1 356.4 173.7Q370.2 157.6 378.0 150.0ZM378.0 150.0Q391.8 152.1 399.6 173.7Q385.8 157.6 378.0 150.0ZM378.0 150.0Q363.5 145.9 352.0 162.6Q366.5 152.2 378.0 150.0ZM378.0 150.0Q392.5 145.9 404.0 162.6Q389.5 152.2 378.0 150.0ZM378.0 150.0Q366.6 140.3 355.3 150.3Q366.7 145.9 378.0 150.0ZM378.0 150.0Q389.4 140.3 400.7 150.3Q389.3 145.9 378.0 150.0ZM378.0 150.0Q372.4 137.7 364.6 141.8Q370.2 141.4 378.0 150.0ZM378.0 150.0Q383.6 137.7 391.4 141.8Q385.8 141.4 378.0 150.0ZM378.0 150.0Q377.6 138.6 373.9 139.5Q374.3 139.9 378.0 150.0ZM378.0 150.0Q378.4 138.6 382.1 139.5Q381.7 139.9 378.0 150.0ZM376.2 150.0L379.8 150.0L373.6 258.0L366.4 258.0Z\"></path></g></svg>";

  /* ---------- tabs ---------- */
  const TABS = [
    { id: "highlights", label: "Highlights" },
    { id: "work",       label: "Work" },
    { id: "about",      label: "About Me" },
    { id: "journey",    label: "My eCommerce Journey" },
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
  const isDark = () => {
    const t = root.getAttribute("data-theme");
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  };
  let themeBtn = null;
  const paintThemeBtn = () => {
    if (!themeBtn) return;
    themeBtn.innerHTML = isDark() ? SUN : MOON;
    themeBtn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
  };
  const toggleTheme = () => {
    const next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("ol-theme", next); } catch (e) {}
    paintThemeBtn();
  };

  /* ---------- disclosure helper ----------
     A button that shows/hides a region. Buttons in the same `group`
     behave like an accordion: opening one closes the others. */
  let uid = 0;
  const groups = {};
  function disclosure(btn, region, group, startOpen) {
    region.id = region.id || "r" + (++uid);
    btn.setAttribute("aria-controls", region.id);
    const set = (open) => {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      region.hidden = !open;
    };
    set(!!startOpen);
    const entry = { btn, set };
    if (group) (groups[group] = groups[group] || []).push(entry);
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      if (open && group) groups[group].forEach((e) => { if (e !== entry) e.set(false); });
      set(open);
    });
    return set;
  }

  /* Open every collapsed region that contains `node` (used by the
     placeholder badge and by links into a case study). */
  function reveal(node) {
    let n = node;
    while (n && n !== document.body) {
      if (n.hidden && n.id) {
        const b = document.querySelector('[aria-controls="' + n.id + '"]');
        if (b && b.getAttribute("aria-expanded") !== "true") b.click();
      }
      n = n.parentElement;
    }
  }

  /* ---------- block renderer (full case studies) ---------- */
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
        if (b.attr) q.appendChild(el("span", "attr", mark(b.attr)));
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
            d.appendChild(el("span", "l", mark(s.label)));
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
    document.body.setAttribute("data-tab", id);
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

  /* Contact lives at the end of About Me: open that tab, then scroll. */
  function goToContact() {
    showTab("about", false);
    try { history.replaceState(null, "", "#contact"); } catch (e) {}
    setTimeout(() => {
      const c = document.getElementById("contact");
      if (c) c.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  /* From a Highlights card: open Work with that case study expanded. */
  function openCase(caseId) {
    showTab("work", true);
    const item = document.getElementById(caseId);
    if (!item) return;
    const btn = item.querySelector(".work-row");
    if (btn && btn.getAttribute("aria-expanded") !== "true") btn.click();
    setTimeout(() => item.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }

  const footNote = () => {
    const f = el("footer", "foot wrap");
    f.appendChild(el("p", null, FOOTNOTE));
    return f;
  };

  /* ---------- Highlights ---------- */
  function panelHighlights() {
    const p = el("div", "panel");
    p.id = "panel-highlights";

    const hero = el("section", "hero wrap");
    const text = el("div", "hero-text");
    if (variant.greeting) text.appendChild(el("p", "greeting", mark(variant.greeting)));
    if (PROFILE.title) text.appendChild(el("p", "title-pill", mark(PROFILE.title)));
    /* one line on desktop; the break only applies on phones */
    text.appendChild(el("h1", null, breakLast(PROFILE.name).replace("<br>", ' <br class="m-br">')));
    text.appendChild(el("p", "hero-lede", mark(variant.lede || LEDE)));
    const cta = el("div", "hero-cta");
    cta.innerHTML =
      '<a class="btn btn-grape" href="mailto:' + PROFILE.email + '">Email me</a>' +
      '<a class="btn btn-outline" href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
      /* only shown once PROFILE.resumeFile names a file that exists */
      (PROFILE.resumeFile
        ? '<a class="btn btn-outline" href="' + PROFILE.resumeFile + '" target="_blank" rel="noopener">Résumé (PDF)</a>'
        : "");
    text.appendChild(cta);
    hero.appendChild(text);

    /* photo + badge */
    const ph = el("div", "hero-photo");
    let showPhoto = true;
    if (PROFILE.photo && isBlank(PROFILE.photo)) {
      if (IS_DRAFT) { todoCount++; ph.appendChild(el("div", "photo photo-missing", '<span class="todo">photo</span>')); }
      else { hiddenCount++; showPhoto = false; }
    } else if (PROFILE.photo) {
      const fig = el("div", "photo");
      const img = document.createElement("img");
      img.src = PROFILE.photo;
      img.alt = PROFILE.photoAlt || PROFILE.name;
      img.decoding = "async";
      fig.appendChild(img);
      ph.appendChild(fig);
    } else {
      showPhoto = false;
    }
    if (showPhoto) {
      if (PROFILE.badge && !drop(PROFILE.badge)) ph.appendChild(el("div", "badge", mark(PROFILE.badge)));
      hero.appendChild(ph);
    }
    p.appendChild(hero);

    /* channel strip */
    if (typeof MARQUEE !== "undefined" && MARQUEE.length) {
      const strip = el("div", "marquee");
      strip.setAttribute("role", "img");
      strip.setAttribute("aria-label", "Marketplace channels I work with: " +
        MARQUEE.slice(0, -1).join(", ") + " and " + MARQUEE[MARQUEE.length - 1]);
      const run = MARQUEE.concat(MARQUEE).join(" ✦ ") + " ✦ ";
      const tick = el("div", "tick");
      tick.setAttribute("aria-hidden", "true");
      tick.appendChild(el("span", null, run));
      tick.appendChild(el("span", null, run));
      strip.appendChild(tick);
      p.appendChild(strip);
    }

    /* results band */
    const res = el("section", "results");
    res.setAttribute("aria-label", "Results");
    const grid = el("div", "results-grid wrap");
    const tilt = [-2, 1.5, -1, 2];
    STATS.forEach((s, i) => {
      if (drop(s.value) || drop(s.label)) { hiddenCount++; return; }
      const d = el("div", "stat");
      d.style.transform = "rotate(" + tilt[i % tilt.length] + "deg)";
      d.appendChild(el("span", "v", mark(s.value)));
      d.appendChild(el("span", "l", mark(s.label.charAt(0).toLowerCase() + s.label.slice(1))));
      grid.appendChild(d);
    });
    res.appendChild(grid);
    res.insertAdjacentHTML("beforeend", WAVE);
    p.appendChild(res);

    /* highlight cards */
    const sec = el("section", "hl-sec wrap");
    sec.appendChild(el("h2", "big-h2", "Selected<br>highlights"));
    const cards = el("div", "hl-grid");
    (typeof HIGHLIGHTS !== "undefined" ? HIGHLIGHTS : []).forEach((h) => {
      if (hidden.has(h.goto)) return;
      const cs = byId[h.goto];
      const card = el("article", "hlcard");
      card.appendChild(el("p", "l", mark(h.label)));
      card.appendChild(el("h3", null, mark(cs ? cs.title : h.goto)));
      card.appendChild(el("p", "x", mark((cs && cs.short) || h.text)));
      const b = el("button", "btn btn-sm btn-white", "Read the case study");
      b.type = "button";
      b.addEventListener("click", () => openCase(h.goto));
      card.appendChild(b);
      cards.appendChild(card);
    });
    sec.appendChild(cards);
    p.appendChild(sec);

    p.appendChild(footNote());
    return p;
  }

  /* ---------- Work ---------- */
  function panelWork() {
    const p = el("div", "panel");
    p.id = "panel-work";

    const head = el("section", "page-head wrap");
    head.appendChild(el("h1", null, 'Selected <br class="m-br">work'));
    head.appendChild(el("p", null, cap(word(ordered.length)) + " case studies. Open any one for the short version."));
    p.appendChild(head);

    const sec = el("section", "wrap");
    const list = el("ul", "work-list");
    ordered.forEach((c, i) => {
      const li = el("li", "work-item");
      li.id = c.id;

      const h3 = el("h3");
      const row = el("button", "work-row");
      row.type = "button";
      row.appendChild(el("span", "work-n", String(i + 1).padStart(2, "0")));
      const t = el("span", "work-t");
      t.appendChild(el("span", "t", mark(c.title)));
      if (c.short && !drop(c.short)) t.appendChild(el("span", "s", mark(c.short)));
      row.appendChild(t);
      row.appendChild(el("span", "plus", PLUS));
      row.lastChild.setAttribute("aria-hidden", "true");
      h3.appendChild(row);
      li.appendChild(h3);

      /* short version */
      const panel = el("div", "work-panel");
      if (c.kicker) panel.appendChild(el("p", "k", mark(c.kicker)));
      panel.appendChild(el("p", "sum", mark(c.summary)));

      /* full case study */
      const full = el("div", "case-full");
      if (c.tags && c.tags.length) {
        const tr = el("div", "tags");
        c.tags.forEach((x) => tr.appendChild(el("span", "tag", x)));
        full.appendChild(tr);
      }
      if (c.meta && c.meta.length) {
        const m = el("div", "meta");
        c.meta.forEach((x) => {
          /* a tile whose value is only a placeholder is left out live */
          if (drop(x.v)) { hiddenCount++; return; }
          const d = el("div");
          d.appendChild(el("span", "k", mark(x.k)));
          d.appendChild(el("span", "v", mark(x.v)));
          m.appendChild(d);
        });
        full.appendChild(m);
      }
      c.body.forEach((b) => { const n = renderBlock(b); if (n) full.appendChild(n); });

      const more = el("button", "btn btn-sm btn-grape", "Read the full case study");
      more.type = "button";
      panel.appendChild(more);
      panel.appendChild(full);
      disclosure(more, full, null, false);
      more.addEventListener("click", () => {
        const open = more.getAttribute("aria-expanded") === "true";
        more.textContent = open ? "Hide the full case study" : "Read the full case study";
      });

      li.appendChild(panel);
      disclosure(row, panel, "work", false);
      list.appendChild(li);
    });
    sec.appendChild(list);
    p.appendChild(sec);

    p.appendChild(footNote());
    return p;
  }

  /* ---------- About Me ---------- */
  const CARD_FILLS = ["c-ice", "c-pink", "c-aqua", "c-pale"];
  const SKILL_FILLS = ["c-aqua", "c-pale", "c-ice", "c-pink"];
  const TILTS = ["r1", "r2", "r3", "r4"];

  function accCard(title, bodyNode, fill, tilt, group, open) {
    const card = el("div", "acc-card " + fill + " " + tilt);
    const h3 = el("h3");
    const btn = el("button");
    btn.type = "button";
    btn.appendChild(el("span", "t", title));
    const plus = el("span", "plus", PLUS);
    plus.setAttribute("aria-hidden", "true");
    btn.appendChild(plus);
    h3.appendChild(btn);
    card.appendChild(h3);
    card.appendChild(bodyNode);
    disclosure(btn, bodyNode, group, open);
    return card;
  }

  function contactSection() {
    const sec = el("section", "contact");
    sec.id = "contact";
    sec.insertAdjacentHTML("beforeend", WAVE);
    const band = el("div", "contact-band");
    const inner = el("div", "contact-in wrap");
    inner.appendChild(el("h2", null, "Contact"));
    if (typeof OUTSIDE !== "undefined") {
      if (OUTSIDE.intro && !drop(OUTSIDE.intro)) inner.appendChild(el("p", "about-out", mark(OUTSIDE.intro)));
      if (OUTSIDE.interests && OUTSIDE.interests.length) {
        const ul = el("ul", "interest-chips");
        OUTSIDE.interests.forEach((it) => ul.appendChild(el("li", null, mark(it.label))));
        inner.appendChild(ul);
      }
    }
    const links = el("div", "contact-links");
    links.innerHTML =
      '<a class="btn btn-aqua" href="mailto:' + PROFILE.email + '">' + PROFILE.email + "</a>" +
      '<a class="btn btn-white" href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
      (PROFILE.instagram ? '<a class="btn btn-white" href="' + PROFILE.instagram + '" target="_blank" rel="noopener">Instagram</a>' : "");
    inner.appendChild(links);
    band.appendChild(inner);
    sec.appendChild(band);
    return sec;
  }

  function panelAbout() {
    const p = el("div", "panel");
    p.id = "panel-about";

    const head = el("section", "page-head wrap");
    head.appendChild(el("h1", null, "About me"));
    if (ABOUT.subtitle && !drop(ABOUT.subtitle)) head.appendChild(el("p", null, mark(ABOUT.subtitle)));
    p.appendChild(head);

    /* intro + How I work */
    const top = el("section", "two-col wrap");
    const intro = el("div", "intro");
    (ABOUT.intro || []).forEach((t) => { if (!drop(t)) intro.appendChild(el("p", null, mark(t))); });
    [ABOUT.looking, ABOUT.personal].forEach((blk) => {
      if (!blk) return;
      if (drop(blk.text)) { hiddenCount++; return; }
      intro.appendChild(el("h3", null, mark(blk.heading)));
      intro.appendChild(el("p", null, mark(blk.text)));
    });
    top.appendChild(intro);

    if (ABOUT.principles && ABOUT.principles.length) {
      const col = el("div", "stack");
      col.appendChild(el("h2", "col-h2", "How I work"));
      const cards = el("div", "cards");
      ABOUT.principles.forEach((pr, i) => {
        const body = el("div", "acc-body");
        body.appendChild(el("p", null, mark(pr.text)));
        cards.appendChild(accCard(mark(pr.title), body, CARD_FILLS[i % 4], TILTS[i % 4], "how", i === 0));
      });
      col.appendChild(cards);
      top.appendChild(col);
    }
    p.appendChild(top);

    /* skills */
    const sk = el("section", "two-col wrap");
    const skHead = el("div", "col-head");
    skHead.appendChild(el("h2", "col-h2", "Skills"));
    skHead.appendChild(el("p", null, "Open a group to see the details."));
    sk.appendChild(skHead);
    const skCards = el("div", "cards");
    SKILLS.forEach((g, i) => {
      const body = el("div", "acc-body");
      const chips = el("div", "chips");
      g.items.forEach((x) => chips.appendChild(el("span", "chip", mark(x))));
      body.appendChild(chips);
      skCards.appendChild(accCard(g.group, body, SKILL_FILLS[i % 4], TILTS[(i + 1) % 4], "skills", false));
    });
    sk.appendChild(skCards);
    p.appendChild(sk);

    p.appendChild(contactSection());
    const cf = el("div", "contact-foot");
    cf.appendChild(footNote());
    p.appendChild(cf);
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

  /* ---------- My eCommerce Journey ---------- */
  function panelJourney() {
    const p = el("div", "panel");
    p.id = "panel-journey";
    if (typeof JOURNEY_MAP === "undefined") return p;

    const head = el("section", "page-head wrap");
    head.appendChild(el("h1", null, breakLast(JOURNEY_MAP.heading || "My eCommerce journey")));
    if (JOURNEY_MAP.intro && !drop(JOURNEY_MAP.intro)) head.appendChild(el("p", null, mark(JOURNEY_MAP.intro)));
    p.appendChild(head);

    const body = el("section", "journey-body wrap");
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
        card.appendChild(el("span", "path-when mono", mark([s.period, s.org].filter(Boolean).join(" · "))));
      }
      flow.appendChild(card);
    });
    body.appendChild(flow);

    /* full record, folded */
    const rec = el("div", "record");
    const h2 = el("h2");
    const btn = el("button");
    btn.type = "button";
    const rt = el("span", "rt");
    rt.appendChild(el("span", "t", "Full record"));
    rt.appendChild(el("span", "s", cap(word(EXPERIENCE.length)) + " roles and " + word(EDUCATION.length) + " degrees"));
    btn.appendChild(rt);
    const plus = el("span", "plus", PLUS);
    plus.setAttribute("aria-hidden", "true");
    btn.appendChild(plus);
    h2.appendChild(btn);
    rec.appendChild(h2);
    const list = el("div", "record-body");
    EXPERIENCE.forEach((j) => {
      const r = el("div", "exprow");
      const left = el("div");
      left.appendChild(el("span", "t", mark(j.title)));
      left.appendChild(el("br"));
      left.appendChild(el("span", "o", mark(j.org)));
      if (j.note) left.appendChild(el("span", "n", mark(j.note)));
      r.appendChild(left);
      r.appendChild(el("span", "d", j.dates));
      list.appendChild(r);
    });
    list.appendChild(el("h3", null, "Education"));
    EDUCATION.forEach((e) => {
      const r = el("div", "exprow");
      const left = el("div");
      left.appendChild(el("span", "t", mark(e.line)));
      r.appendChild(left);
      r.appendChild(el("span", "d", e.year));
      list.appendChild(r);
    });
    rec.appendChild(list);
    disclosure(btn, list, null, false);
    body.appendChild(rec);
    p.appendChild(body);

    p.appendChild(footNote());
    return p;
  }

  /* ---------- build ---------- */
  function build() {
    const app = document.getElementById("app");

    /* LA sunset, behind everything; desktop and phone versions */
    const scene = el("div", "scene");
    scene.setAttribute("aria-hidden", "true");
    scene.appendChild(el("div", "scene-desk", SCENE_DESK));
    scene.appendChild(el("div", "scene-phone", SCENE_PHONE));
    scene.querySelectorAll(".scene-desk, .scene-phone").forEach((d) => (d.style.height = "100%"));
    app.appendChild(scene);

    const page = el("div", "page");

    /* header */
    const head = el("header", "site-head wrap");
    const row = el("div", "head-row");
    const home = el("button", "home-btn", PROFILE.name);
    home.type = "button";
    home.addEventListener("click", () => showTab("highlights", true));
    row.appendChild(home);
    const actions = el("div", "head-actions");
    themeBtn = el("button", "theme-btn");
    themeBtn.type = "button";
    themeBtn.addEventListener("click", toggleTheme);
    paintThemeBtn();
    actions.appendChild(themeBtn);
    const contact = el("button", "contact-btn", "Contact");
    contact.type = "button";
    contact.addEventListener("click", goToContact);
    actions.appendChild(contact);
    row.appendChild(actions);
    head.appendChild(row);

    const tabs = el("div", "tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Sections");
    TABS.forEach((t) => {
      const b = el("button", "tab", t.label);
      b.type = "button";
      b.id = "tab-" + t.id;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", "false");
      b.setAttribute("aria-controls", "panel-" + t.id);
      b.addEventListener("click", () => showTab(t.id, true));
      tabs.appendChild(b);
    });
    head.appendChild(tabs);
    page.appendChild(head);

    const main = el("main");
    main.appendChild(panelHighlights());
    main.appendChild(panelWork());
    main.appendChild(panelAbout());
    main.appendChild(panelJourney());
    page.appendChild(main);
    app.appendChild(page);

    showTab(activeTab, false);
    if (hash === "contact") goToContact();

    window.addEventListener("hashchange", () => {
      const h = (location.hash || "").replace("#", "").toLowerCase();
      if (h === "contact") { goToContact(); return; }
      if (TAB_IDS.indexOf(h) > -1 && h !== activeTab) showTab(h, false);
    });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintThemeBtn);

    /* TODO badge — jumps across tabs, opening whatever hides the spot */
    if (todoCount > 0) {
      const badge = el("button", "todo-badge", todoCount + " unresolved — click to jump");
      badge.type = "button";
      let idx = 0;
      badge.addEventListener("click", () => {
        const all = Array.prototype.slice.call(document.querySelectorAll(".panel .todo"));
        if (!all.length) return;
        const target = all[idx % all.length];
        idx++;
        const panel = target.closest(".panel");
        if (panel) showTab(panel.id.replace("panel-", ""), true);
        reveal(target);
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

    document.title = PROFILE.name + " — " + (PROFILE.title || PROFILE.positioning);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
