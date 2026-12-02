/* ============================================================
   content.js — EVERYTHING YOU EDIT LIVES IN THIS FILE.
   ============================================================

   You should never need to touch index.html, styles.css, or app.js
   to change what the site says. Edit this file, save, refresh.

   PLACEHOLDERS
   ------------
   Anything written as [[TODO: ... ]] marks something not yet
   written. In draft mode these render highlighted with a counter
   bottom-right. On the live site they are left out of the page
   entirely — see DRAFT_MODE below.

   Resolve one by deleting the [[TODO: ...]] wrapper and writing
   the real text in its place.
============================================================ */

/* DRAFT_MODE
   "auto"  — draft when you open index.html from your own machine,
             live when it's served from a real URL. This is the
             setting you want: you see the TODOs while editing and
             they can never reach the published site by accident.
   true    — always draft.  false — always live.

   When live, any field that is ONLY a placeholder is left out of
   the page entirely rather than shown. A placeholder sitting in
   the MIDDLE of real text still renders bright red, because a
   half-written sentence should never ship quietly. */
const DRAFT_MODE = "auto";


/* ------------------------------------------------------------
   1. WHO YOU ARE
------------------------------------------------------------ */
const PROFILE = {
  name: "Olive Liu",
  // Positioning line. Deliberately NOT a title claim — your title of
  // record is Technical Project Manager and it stays exact in the
  // experience section below. This matches your LinkedIn headline.
  positioning: "Technical Product Manager — Platform & API Integrations",
  subline: "Marketplace, Ads & Catalog Data Syndication · eCommerce SaaS",
  location: "Los Angeles, CA",
  email: "liujiaxu.olive@gmail.com",
  linkedin: "https://www.linkedin.com/in/olive-liu-50385a39/",
  linkedinLabel: "linkedin.com/in/olive-liu",
  /* Résumé button. Empty string = no button shown.
     When you're ready: put the PDF in this folder and set this to
     its filename, e.g. "Olive_Liu_Resume.pdf". Remember the repo
     is public, so anything here is downloadable and indexed. */
  resumeFile: "",

  // Profile photo, shown on the Highlights tab next to your name.
  // Square crop works best. Put the file in an images/ folder and
  // point photo at it, e.g. "images/profile.jpg". Set photo to ""
  // to remove the slot entirely.
  photo: "images/profile.jpg",
  photoAlt: "Olive Liu, wearing dark-framed glasses, resting her head on one hand.",
};

const LEDE =
  "I work where product data, marketplace APIs, and merchant outcomes intersect — " +
  "turning integration problems that people route around into systems they can rely on.";

const BIO = [
  "I'm a Product Operations Manager at a SaaS commerce platform, and since May 2026 I've led the Integration team, which had gone six months without a product owner. I lead three engineers day to day, own quarterly planning and triage, and I'm accountable for what we ship.",

  "Thirteen years in eCommerce — the last four-plus building marketplace integrations — means I know what a broken product feed costs a merchant, because I spent years resolving them by hand before I was the one designing the system. That's the background I bring to product work: I know what \"correct\" looks like in this domain, which is what lets me tell when a spec, a data contract, or an AI-generated output is quietly wrong.",
];

/* Headline stats. Keep these to things that are confirmed and checkable. */
const STATS = [
  { value: "5,000+", label: "Merchant accounts migrated" },
  { value: "5",      label: "Marketplace channels shipped" },
  { value: "1,000+", label: "Retail stores launched" },
  { value: "Zero",   label: "Client-facing outages" },
];

/* Three teasers on the landing tab. `goto` is a case study id —
   clicking the card jumps to the Work tab and opens it. */
const HIGHLIGHTS = [
  { goto: "error-framework",
    label: "Product I defined and shipped",
    text: "Rebuilt the layer that explains marketplace errors — categorization, attribute-level parsing, and recommended actions across five channels." },
  { goto: "channel-reporting",
    label: "Product my team shipped",
    text: "Ads performance and marketplace settlement reporting, delivered to merchants and to internal platform teams." },
  { goto: "google-mapi",
    label: "Program delivered under a hard deadline",
    text: "5,000+ merchant accounts migrated to the Google Merchant API, four days ahead of an immovable sunset, with zero incidents." },
];


/* ------------------------------------------------------------
   2. CASE STUDIES
   ------------------------------------------------------------
   Order here is the DEFAULT order on the page.
   Variants (section 4) can reorder or hide them per recipient.

   `tags` drive variant filtering. Use them consistently:
     product · platform · api · migration · data · 0-to-1
     discovery · ai · partner · compliance · scale

   Block types available in `body`:
     { t: "p",        text: "..." }
     { t: "ul",       items: ["...", "..."] }
     { t: "quote",    text: "...", attr: "..." }
     { t: "decision", title: "...", why: "...", alt: "..." }
     { t: "outcome",  stats: [{value,label}], items: ["..."] }
     { t: "status",   text: "..." }          // amber callout
     { t: "tags",     items: ["Amazon","Walmart"] }
     { t: "h",        text: "Section heading" }
------------------------------------------------------------ */

const CASE_STUDIES = [

  /* ---------- 01 ---------- */
  {
    id: "error-framework",
    kicker: "Product definition",
    title: "Marketplace Error Interpretation Framework",
    summary: "Marketplace errors are written for machines. Users stopped trusting them and validated externally before acting. I rebuilt the layer that explains them.",
    tags: ["product", "platform", "data", "discovery", "ai"],
    meta: [
      { k: "Role",     v: "Product owner — discovery through delivery" },
      { k: "Team",     v: "3 engineers + front-end partner" },
      { k: "Scale",    v: "Millions of SKUs, millions of errors" },
      { k: "Timeline", v: "Early 2026 – present" },
    ],
    body: [
      { t: "h", text: "The problem" },
      { t: "p", text: "Marketplaces reject product data with error messages written for machines, not for the people who have to fix them. On our platform those errors arrived delayed, stripped of context, and hard to interpret — so users stopped treating the error tool as a source of truth. They validated errors externally before acting on them." },
      { t: "p", text: "Underneath that, there was no shared method. Every feed manager, onboarding manager, and support agent resolved errors their own way, relying on personal experience and independent research. Expertise lived in individuals, not in the product — which meant resolution quality varied by who picked up the ticket, and nothing compounded." },

      { t: "quote", text: "Error Resolution is not trusted or used as a primary decision-making tool because error data is delayed, context-poor, and difficult to interpret — forcing users to validate errors externally before taking action.", attr: "The problem statement I wrote to anchor the work" },

      { t: "h", text: "Discovery" },
      { t: "p", text: "I designed and facilitated three structured workshop sessions across deliberately different user segments — feed builders, onboarding managers, feed managers, support teams, and account managers — covering both internal operators and client-facing roles, so I'd surface divergent use cases rather than one team's version of the problem." },
      { t: "ul", items: [
        "<strong>Silent fill</strong> before group discussion, so the loudest voice didn't set the frame.",
        "<strong>Real-case walkthroughs</strong> using actual errors from live accounts, not hypotheticals.",
        "<strong>Pain classification and dot-voting</strong> to separate severity from frequency.",
        "<strong>Async input and account validation</strong> to check the patterns held outside the room.",
      ]},
      { t: "p", text: "The consistent finding: users didn't distrust the interface, they distrusted the <em>data behind it</em>. That reframed the project." },

      { t: "h", text: "Key decisions" },
      { t: "decision",
        title: "Made the Platform data contract a hard gate for all downstream display work",
        why: "Ownership between the Platform and Syndication teams was blurred, which meant display work could ship on top of data that wasn't guaranteed. I defined the data contract as an explicit gate — nothing downstream proceeded until it was settled.",
        alt: "Alternative rejected: parallelize UI and data work to hit the date. It would have looked faster and produced a prettier interface on top of the same untrusted data." },
      { t: "decision",
        title: "Kept AI translation explicitly assistive until the schema was stable",
        why: "AI-generated error translation was the most visible possible win. But translating an inconsistent, un-normalized error set produces confident-sounding output over unreliable input. I held it as an assistive layer until structural normalization landed.",
        alt: "Trade-off accepted: a less impressive early demo, in exchange for not building a trust problem into the feature meant to fix a trust problem." },
      { t: "decision",
        title: "Held thin-slice scope when the timeline moved",
        why: "When the schedule shifted and there was more calendar available, I explicitly deferred client reporting and non-critical UI rather than absorbing the extra time into scope.",
        alt: "Deferred, not cut: both remain on the roadmap with the sequencing intact." },

      { t: "h", text: "What shipped" },
      { t: "ul", items: [
        "<strong>Error code categorization</strong> across every supported channel, replacing per-channel idiosyncratic codes with one taxonomy.",
        "<strong>Attribute-level parsing</strong> — the specific misaligned fields are extracted from the raw error and surfaced directly, so a user sees <em>which</em> attribute failed rather than that something did.",
        "<strong>An interpretation library</strong> in a unified format converting each channel's error into a human-readable explanation plus a recommended action.",
        "<strong>Inline help</strong> — channel-hosted help articles crawled and surfaced next to the error, removing the round trip to external documentation.",
        "<strong>A front-end workflow</strong> built in partnership with a front-end engineer.",
      ]},
      { t: "tags", items: ["Amazon", "Walmart", "eBay", "TikTok", "Target", "Google — in progress"] },

      { t: "h", text: "How it was built — AI with a human correction loop" },
      { t: "p", text: "I used AI to run the analysis, prioritize the error set, and generate a framework that could be applied across channels rather than rebuilt per channel. The framework is only as good as its quality gate, so I owned that gate personally." },
      { t: "p", text: "I QA'd the generated output and rewrote what was wrong. The failure modes were consistent: interpretations falling back to a generic default message and reading as authoritative, miscategorized error codes, and inconsistent formatting across channels. I fed each validated correction back so the framework improved on the next pass rather than repeating the same class of mistake." },
      { t: "p", text: "<strong>The QA was the hard part, and it is not generalizable.</strong> Catching a wrong error interpretation requires knowing what the channel actually meant — which comes from years of resolving these errors by hand. The AI accelerated the build; the domain knowledge is what made the output trustworthy." },


      { t: "h", text: "What I took away" },
      { t: "ul", items: [
        "<strong>Trust failures are not UX problems.</strong> Fixing the display before fixing data freshness produces cosmetic progress only. Sequencing matters more than delivery speed.",
        "<strong>Cross-functional ownership ambiguity is a sequencing risk.</strong> Making the Platform data contract a hard gate was the most structurally important decision in the project.",
        "<strong>AI-assisted features must connect to structural normalization</strong>, or they address readability rather than actionability.",
        "<strong>More time on the calendar does not justify more scope.</strong> Holding thin-slice discipline through a timeline shift is one of the harder execution skills.",
      ]},
    ],
  },

  /* ---------- 02 ---------- */
  {
    id: "channel-reporting",
    kicker: "Data platform product",
    title: "Channel Integration Reporting",
    summary: "Ads performance and marketplace settlement reporting, delivered to merchants and to internal platform teams. The product my team shipped while I led it.",
    tags: ["product", "platform", "data", "api", "discovery"],
    meta: [
      { k: "Role",      v: "Product owner — scoping, definition, sign-off" },
      { k: "Team",      v: "Integration team — 3 engineers" },
      { k: "Delivered", v: "End Q2 2026 and through Q3 2026" },
      { k: "Customers", v: "Merchants, and internal platform initiatives" },
    ],
    body: [
      { t: "h", text: "What the team owns" },
      { t: "p", text: "The Integration team owns channel integrations across Shopify, BigCommerce, and the marketplace and ads channels. That work serves two distinct customers: merchants, who need reporting and source data delivered directly to them, and other platform initiatives inside the company, which depend on the same data. Two audiences with different tolerances for latency, shape, and completeness — which is most of what makes the scoping hard." },

      { t: "h", text: "What shipped" },
      { t: "ul", items: [
        "<strong>Performance reporting across major ads channels</strong> — Google, Meta, Microsoft, and others.",
        "<strong>Marketplace settlement reporting</strong> across the main marketplace channels — Amazon, eBay, Walmart, and more.",
      ]},
      { t: "p", text: "Delivered end of Q2 2026 and through Q3 2026 — at and after I took over the team in May, so this is work the team delivered under my ownership." },

      { t: "h", text: "What I owned" },
      { t: "p", text: "This was definitional, not delivery coordination. I ran the user interviews, defined scope and identified the gaps, wrote the tickets, and signed off to the engineering team I manage." },

      { t: "h", text: "What was hard" },
      { t: "decision",
        title: "Determining whether settlement data creates or exposes PII",
        why: "Settlement data sits close to transaction records. Whether any of it constitutes PII — and what the handling guidance should be — had to be answered before the reporting could ship.",
        alt: "" },
      { t: "decision",
        title: "Per-channel setup guidance, because no two channels share a data structure",
        why: "Every channel exposes settlement and performance data differently. Generic setup documentation would have been wrong for most channels, so the guidance had to be built per channel without fragmenting into unmaintainable one-offs.",
        alt: "" },
      { t: "decision",
        title: "Chose the TikTok data endpoint and the resulting data structure",
        why: "Decided which TikTok data endpoint to integrate against and what shape the resulting data would take.",
        alt: "" },

      { t: "outcome",
        stats: [
          { value: "Q2–Q3 2026", label: "Delivered" },
          { value: "2", label: "Report families shipped" },
        ],
        items: [
          "Ads performance reporting live across major ads channels; marketplace settlement reporting live across the main marketplace channels.",
        ]},
    ],
  },

  /* ---------- 03 ---------- */
  {
    id: "localfind",
    kicker: "Zero to one",
    title: "Walmart LocalFind / BYOD Syndication",
    summary: "A nationwide pilot with no existing pathway, a partner still shaping requirements, and an aggressive window. It became a sellable offering.",
    tags: ["product", "0-to-1", "api", "partner", "scale"],
    meta: [
      { k: "Role",     v: "Technical PM / program lead" },
      { k: "Scope",    v: "1,000+ stores nationwide" },
      { k: "Launched", v: "200K+ product offerings" },
      { k: "Outcome",  v: "Now a sellable offering" },
    ],
    body: [
      { t: "h", text: "The problem" },
      { t: "p", text: "Walmart's LocalFind / BYOD program required syndicating local store-level inventory and offers — a fundamentally different data shape from standard marketplace listings, with store-level granularity across a national footprint. We had no existing pathway for it, an aggressive delivery window, and a partner whose requirements were still forming." },

      { t: "h", text: "What I owned" },
      { t: "ul", items: [
        "Defined the product roadmap and release plan.",
        "Wrote PRDs, user stories, and acceptance criteria.",
        "Coordinated engineering, sales, operations, product, partnerships, GTM, the client, and Walmart's development team.",
        "Managed API integrations spanning our platform, Walmart, and client systems, and owned API mapping across three parties.",
        "Debugged and QA'd JSON/XML feed mismatches through launch.",
        "Created documentation for team enablement so the launch didn't depend on me.",
      ]},

      { t: "outcome",
        stats: [
          { value: "1,000+",      label: "Stores nationwide" },
          { value: "200K+",       label: "Product offerings live" },
          { value: "Productized", label: "On the sales offering sheet" },
        ],
        items: [
          "Shipped the first customer successfully, which converted the pilot from an experiment into a repeatable capability.",
          "The offering now sits on the company's sales sheet and is open for the sales cycle — the pilot became a product line, not a one-off delivery.",
        ]},

      { t: "h", text: "Why this one matters" },
      { t: "p", text: "Most integration work is executing against a defined spec. This was the opposite — an undefined capability, a partner still shaping requirements, and internal teams that needed something concrete to sell. Getting from that to a documented, repeatable offering is the part I'd point to: the deliverable wasn't a launch, it was a capability the business could sell again without me in the room." },
    ],
  },

  /* ---------- 04 ---------- */
  {
    id: "google-mapi",
    kicker: "Program leadership",
    title: "Google Merchant API Migration",
    summary: "An immovable external deadline, thousands of merchant feeds across three platforms, and early ambiguity in the partner's own requirements. Delivered four days early with zero incidents.",
    tags: ["migration", "api", "scale", "partner", "platform"],
    meta: [
      { k: "Role",      v: "Project lead — scoping through delivery" },
      { k: "Scope",     v: "5,000+ merchant accounts, 3 platforms" },
      { k: "Deadline",  v: "Aug 18, 2026 — external, immovable" },
      { k: "Delivered", v: "Aug 14, 2026 — four days early" },
    ],
    body: [
      { t: "h", text: "The problem" },
      { t: "p", text: "Google announced the sunset of the Content API for Shopping effective August 18, 2026, requiring every integration to move to the Merchant API. This was not a roadmap item that could slip. Missing it meant service disruption for merchants and client escalation — the feeds simply stop working." },
      { t: "p", text: "The migration spanned three platforms — FDX Classic, Surface App, and BigCommerce — across thousands of merchant feeds with different technical configurations, data source types, and complex feed rule setups. Compounding it, Google's requirements around GCP registration and authorization were ambiguous early on, which blocked the team and made level-of-effort estimates unreliable at exactly the moment we needed to commit to a plan." },

      { t: "h", text: "How I ran it" },
      { t: "ul", items: [
        "Drove technical scoping and phased migration planning across Platform Engineering and Operations.",
        "Designed and led a <strong>cohort rollout strategy</strong> so thousands of feeds moved in controlled waves rather than a single cutover.",
        "Authored the Jira program structure and execution tickets, including anchor Merchant Center account setup.",
        "Worked directly with Google's technical solutions team to resolve API ambiguity and unblock engineering.",
        "Delivered weekly leadership updates carrying explicit risk and timeline visibility, so escalations happened early rather than at the deadline.",
      ]},

      { t: "h", text: "Key decisions" },
      { t: "decision",
        title: "Resolved the GCP registration ambiguity instead of planning around it",
        why: "The team's working assumption was that each client might require individual Merchant Center registration — an enormous manual effort across thousands of accounts. I pushed the question to Google's technical solutions team and confirmed it was not required.",
        alt: "Impact: level of effort dropped substantially, client-level re-authorization was eliminated entirely, and no individual client outreach was needed." },
      { t: "decision",
        title: "Escalated a security risk nobody had flagged",
        why: "Testing was running against a shared anchor Merchant Center account. I raised the isolation risk with leadership and drove creation of a dedicated, isolated account before it became an incident.",
        alt: "This was not on the migration plan. It was a risk found while executing, and raising it was more useful than staying on schedule." },
      { t: "decision",
        title: "Audited for hidden dependencies outside the client library",
        why: "The migration plan assumed Content API usage was contained within the client library. An internal audit found dependencies outside it — which would have surfaced as breakage after the sunset, when there would be no path back.",
        alt: "" },
      { t: "decision",
        title: "Built a hybrid data source strategy rather than forcing parity",
        why: "Some merchants had feed rule configurations that could not be replicated in the Merchant API. Rather than block those accounts or degrade their setups silently, I designed a hybrid data source approach to carry them through.",
        alt: "Trade-off accepted: additional complexity for a subset of accounts, in exchange for not breaking the merchants with the most sophisticated configurations." },

      { t: "h", text: "Timeline" },
      { t: "ul", items: [
        "<strong>Q4 2025</strong> — Phase 1 complete: initial library and endpoint migration.",
        "<strong>Mar 31, 2026</strong> — all new client onboarding moved to the Merchant API.",
        "<strong>Jun 30, 2026</strong> — Phase 2 cohort rollout target for existing product feeds.",
        "<strong>Aug 14, 2026</strong> — migration complete.",
        "<strong>Aug 18, 2026</strong> — Content API sunset.",
      ]},

      { t: "outcome",
        stats: [
          { value: "5,000+", label: "Accounts migrated" },
          { value: "4 days", label: "Ahead of deadline" },
          { value: "0",      label: "Incidents" },
          { value: "0",      label: "Service disruptions" },
        ],
        items: [
          "Delivered ahead of an immovable external deadline with no client-facing service disruption and no client escalations.",
          "Low-severity errors surfaced during rollout and were resolved without incident.",
          "Client-level Merchant Center re-authorization eliminated — no individual client outreach required across the entire base.",
          "New client onboarding had already been running on the Merchant API for five months before the sunset.",
        ]},
    ],
  },

  /* ---------- 05 ---------- */
  {
    id: "walmart-oauth",
    kicker: "Platform migration",
    title: "Walmart Marketplace OAuth 2.0 Migration",
    summary: "Moving 100+ clients off legacy authentication while order, inventory, and feed operations kept running — against partially undocumented partner behavior.",
    tags: ["migration", "api", "partner", "platform"],
    meta: [
      { k: "Role",    v: "Technical PM" },
      { k: "Scope",   v: "100+ clients and systems" },
      { k: "Partner", v: "Walmart Marketplace" },
      { k: "Result",  v: "100% migrated, zero critical outages" },
    ],
    body: [
      { t: "h", text: "The problem" },
      { t: "p", text: "Walmart Marketplace integrations had to move from legacy authentication to OAuth 2.0 across more than a hundred clients — while order, inventory, and feed operations continued running. Walmart's documentation was ambiguous in places, and some API behavior was undocumented entirely." },

      { t: "h", text: "Approach" },
      { t: "ul", items: [
        "<strong>Phased by blast radius</strong> — sequenced the rollout from low-impact to high-impact feeds so failures surfaced where they were cheap, and built a tracking system to monitor progress across the base.",
        "<strong>Diagnosed the auth failures directly</strong> — token refresh versus client credentials behavior, missing API scopes including facilities and WFS access, and feed/API failures spanning promo feed format and disable-feed endpoint changes.",
        "<strong>Opened a direct channel with Walmart</strong> to clarify undocumented behavior, escalate inconsistencies, and translate technical issues into actionable partner requests instead of waiting on documentation.",
        "<strong>Added post-authentication validation checks</strong> so scope misconfigurations were caught at setup rather than discovered later as partial functionality.",
        "<strong>Ran the retrospective</strong> and standardized the migration and validation workflow for reuse.",
      ]},

      { t: "outcome",
        stats: [
          { value: "100%",     label: "Of 100+ clients migrated" },
          { value: "0",        label: "Critical outages" },
          { value: "Reusable", label: "Standardized workflow" },
        ],
        items: [
          "Faster issue resolution through improved escalation paths, and increased reliability of authentication and API workflows.",
          "Improved internal documentation and onboarding, so the next migration doesn't start from scratch.",
        ]},
    ],
  },

  /* ---------- 06 ---------- */
  {
    id: "shopify-tokens",
    kicker: "Partner compliance",
    title: "Shopify App Compliance & Token Ownership Audit",
    summary: "500+ API tokens with unclear ownership, a legacy app to sunset, and a compliance deadline. Cut the migration timeline by three weeks.",
    tags: ["compliance", "api", "partner", "migration"],
    meta: [
      { k: "Role",     v: "Technical liaison, engineering ↔ business" },
      { k: "Scope",    v: "500+ API tokens audited" },
      { k: "Partners", v: "Shopify, legal, finance, ops, sales" },
      { k: "Result",   v: "10 weeks → 7 weeks" },
    ],
    body: [
      { t: "h", text: "The problem" },
      { t: "p", text: "Shopify public app requirements meant every API activity had to be brought into compliance, and a legacy app had to be sunset. Nobody had a clear picture of who owned which of the 500+ API tokens in use, or which were still active — and the answer determined both the migration path and the compliance exposure." },

      { t: "h", text: "What I did" },
      { t: "ul", items: [
        "Audited 500+ API tokens to establish ownership and usage patterns, then partnered with stakeholders to classify them and manage the legacy app sunset.",
        "Designed a bulk validation workflow leveraging partner data rather than validating account by account — this is where most of the timeline compression came from.",
        "Proposed explicit handling strategies for edge cases: failing imports and non-compliant tokens, so they were decisions rather than surprises.",
        "Coordinated across operations, sales, and legal on migration strategy, and managed communications with Shopify on requirements, timeline, and feature requests.",
        "Owned technical dimensions including OAuth flow optimization, UX enhancements, troubleshooting, and testing.",
      ]},

      { t: "outcome",
        stats: [
          { value: "30%",        label: "Timeline reduction (10 → 7 weeks)" },
          { value: "500+",       label: "Tokens audited & classified" },
          { value: "Repeatable", label: "Partner validation process" },
        ],
        items: [
          "Reduced compliance risk related to API ownership and platform policy.",
          "Established a repeatable validation process with an external partner, and kept leadership informed of risks early enough to act on them.",
        ]},
    ],
  },

  /* ---------- 07 ---------- */
  /* Everything here is from Olive's description (2026-12-01).
     Placeholders mark what isn't known yet; they're hidden on the
     live site and highlighted when you open the files locally. */
  {
    id: "ie-autoclosure",
    kicker: "Ops efficiency",
    title: "I/E Autoclosure: Import & Export Alert Tickets",
    summary: "Import and export alerts reached the global ops team as duplicate Zoho tickets through an email path. Creating them through the API instead deduplicates tickets and auto-closes the ones whose errors resolve on their own, so ops and support can focus on the real errors.",
    tags: ["platform", "api", "scale"],
    meta: [
      { k: "Role",     v: "[[TODO: your role — what you owned]]" },
      { k: "Users",    v: "Global ops and support teams; clients subscribed to alerts" },
      { k: "Scale",    v: "3,000+ accounts" },
      { k: "Status",   v: "Going GA" },
      { k: "Timeline", v: "[[TODO: start date]]" },
    ],
    body: [
      { t: "h", text: "The problem" },
      { t: "p", text: "Imports and exports raise alerts when something goes wrong. Those alerts became tickets in Zoho through an email path, and that path created duplicate tickets. The result was too much noise for the global ops team to focus on the issues that actually needed resolving." },

      { t: "p", text: "[[TODO: what you owned on this — e.g. scoping, requirements, rollout. Use your own verbs; don't write 'led' unless you did.]]" },

      { t: "h", text: "The change" },
      { t: "ul", items: [
        "<strong>Create tickets through the API</strong> instead of the email path.",
        "<strong>Deduplicate</strong> tickets.",
        "<strong>Auto-close</strong> a ticket when its error resolves on its own.",
      ]},

      { t: "h", text: "Who it helps" },
      { t: "ul", items: [
        "<strong>Ops and support</strong> are left with the real errors to work on, not the noise.",
        "<strong>Clients who subscribe to the alerts</strong> get better communication.",
        "[[TODO: anything measured so far — e.g. ticket volume or duplicates before vs after, from a pilot or beta]]",
      ]},

      { t: "status", text: "In the process of going GA. The rollout covers 3,000+ accounts." },
    ],
  },
];


/* ------------------------------------------------------------
   3. SKILLS & EXPERIENCE
------------------------------------------------------------ */

const SKILLS = [
  { group: "Product",   items: ["Discovery & user research", "Roadmap & quarterly planning", "PRDs, user stories, acceptance criteria", "Prioritization & scope control", "Data contracts & cross-team alignment"] },
  { group: "Technical", items: ["REST APIs", "JSON / XML", "OAuth 2.0", "GraphQL", "Feed & data pipelines", "Postman", "API debugging"] },
  { group: "Channels",  items: ["Amazon", "Walmart", "eBay", "TikTok Shop", "Target", "Google Merchant Center", "Meta", "Microsoft", "Mirakl", "Shopify", "BigCommerce", "Magento"] },
  { group: "Practice",  items: ["Agile / Scrum", "Jira, Asana, Confluence, Figma", "AI-assisted delivery with human QA loops", "Technical documentation & enablement"] },
];

/* ------------------------------------------------------------
   ABOUT ME  (tab 3)
   ------------------------------------------------------------
   This is the one page where sounding like a person matters more
   than sounding polished. Read it aloud; if it isn't how you'd
   say it, change it.
------------------------------------------------------------ */

const ABOUT = {
  intro: [
    "I'm a Technical Project Manager at a SaaS commerce platform, and since May 2026 I've been the acting product owner for the Integration team, which had gone six months without one. I lead three engineers day to day, own quarterly planning and triage, and I'm accountable for what we ship.",
    "Thirteen years in eCommerce — the last four-plus building marketplace integrations — means I know what a broken product feed costs a merchant, because I spent years resolving them by hand before I was the one designing the system. That's the background I bring to product work: I know what \"correct\" looks like in this domain, which is what lets me tell when a spec, a data contract, or an AI-generated output is quietly wrong.",
  ],

  /* Each of these is drawn from a real decision you made and
     documented. They're principles with receipts, not slogans. */
  principles: [
    { title: "Fix the data before you fix the display",
      text: "On the error resolution work, the obvious move was to improve the interface. The actual problem was that users didn't trust the underlying data. Fixing the display first would have produced cosmetic progress and left the trust failure intact. Trust failures are not UX problems." },
    { title: "Make ownership explicit, early, in writing",
      text: "When two teams share a boundary and nobody has written down who owns what, that ambiguity shows up later as a sequencing problem. I made the Platform data contract a hard gate — nothing downstream moved until it was settled. It was the most structurally important decision in that project." },
    { title: "More calendar is not more scope",
      text: "When a timeline shifts, the default is to absorb the extra time into the build. I deferred client reporting and non-critical UI instead and kept the slice thin. Holding that discipline through a schedule change is harder than holding it under pressure." },
    { title: "If you can't tell when the output is wrong, you can't use the tool",
      text: "I use AI heavily — it ran the analysis and generated the cross-channel framework for the enrichment work. But I QA'd and rewrote what it got wrong, then fed the corrections back so it improved. That loop only works because I know what a correct marketplace attribute looks like. The tool accelerated the build; the domain knowledge is what made the output trustworthy." },
  ],

  looking: {
    heading: "What I'm looking for",
    text: "[[TODO: ABOUT — write two or three sentences on what you actually want next: the kind of product surface, the kind of team, the kind of problem. Be specific enough that a hiring manager can tell whether their role is it. This is the section recruiters read most closely and it's the one I can't write for you.]]",
  },

  /* The "outside the work" content moved to its own tab —
     see OUTSIDE below. */
};


/* ------------------------------------------------------------
   OUTSIDE WORK  (tab 5)
   ------------------------------------------------------------
   Your photos, your captions. Only what you put here is visible.

   TO ADD A PHOTO
   1. Make a folder called  images  next to index.html.
   2. Drop the picture in it.
   3. Point `src` at it, e.g. "images/hiking.jpg".

   Before you add them, resize. A photo straight off a phone is
   3–6 MB and will make the page crawl. Aim for roughly 1200px
   on the long edge and under 400 KB each. On a Mac: open in
   Preview → Tools → Adjust Size. Any online image compressor
   works too.

   `size` controls the tile shape in the grid:
     "normal" (square-ish) · "wide" (two columns) · "tall"

   `alt` is for screen readers and shows if the image fails to
   load. Describe what's in the shot, plainly.

   Delete any slots you don't use. Four good photos beat eight
   filler ones.
------------------------------------------------------------ */

const OUTSIDE = {
  heading: "Outside work",

  intro: "[[TODO: INTRO — two or three sentences in your own voice about who you are away from the job. Not a list of hobbies — the thing someone would actually remember about you. Write it the way you'd say it out loud.]]",

  /* Empty slots until real photos go in. Replace each src with a
     filename, e.g. "images/hiking.jpg". On the live site, a slot
     whose src is still a placeholder is left out entirely. */

  photos: [
    { src: "[[TODO: photo]]", size: "normal",
      alt: "[[TODO: describe the shot]]",
      caption: "[[TODO: caption — one or two sentences, yours]]" },

    { src: "[[TODO: photo]]", size: "normal",
      alt: "[[TODO: describe the shot]]",
      caption: "[[TODO: caption]]" },

    { src: "[[TODO: photo]]", size: "wide",
      alt: "[[TODO: describe the shot]]",
      caption: "[[TODO: caption]]" },

    { src: "[[TODO: photo]]", size: "tall",
      alt: "[[TODO: describe the shot]]",
      caption: "[[TODO: caption]]" },

    { src: "[[TODO: photo]]", size: "normal",
      alt: "[[TODO: describe the shot]]",
      caption: "[[TODO: caption]]" },
  ],

  /* Interest cards, each with a small drawing. `icon` picks the
     drawing: "lantern", "camera", "writing", "family", "manga"
     (drawings live in app.js). `note` is optional — one line in
     your own words; it stays hidden on the live site until written. */
  interests: [
    { icon: "lantern", label: "Born in China",  note: "[[TODO: optional — one line, your words]]" },
    { icon: "camera",  label: "Photography",    note: "[[TODO: optional — one line, your words]]" },
    { icon: "writing", label: "Writing",        note: "[[TODO: optional — one line, your words]]" },
    { icon: "family",  label: "Mother of two",  note: "[[TODO: optional — one line, your words]]" },
    { icon: "manga",   label: "Anime nerd",     note: "[[TODO: optional — one line, your words]]" },
  ],

  closer: "[[TODO: OPTIONAL — one closing line, or delete this field entirely.]]",
};


/* ------------------------------------------------------------
   MY ECOMMERCE JOURNEY  (tab 4) — drawn stages
   The tab shows these three stages, then the Full record list
   (EXPERIENCE and EDUCATION, below).
   ------------------------------------------------------------
   Three stages, each with a simple line drawing. `art` picks the
   drawing: "store", "marketplace" or "feeds" (drawings live in
   app.js). Period and org come from the Journey eras below —
   keep them in step if those change.
------------------------------------------------------------ */

const JOURNEY_MAP = {
  heading: "My eCommerce journey",
  stages: [
    {
      art: "store",
      label: "Traditional commerce",
      text: "Purchasing goods and merchandising them.",
      period: "2013 – 2017",
      org: "Newegg",
    },
    {
      art: "marketplace",
      label: "Marketplace commerce",
      text: "Selling goods on high-traffic marketplace sites like Amazon, eBay, and Walmart.",
      period: "2017 – 2021",
      org: "CPO Commerce",
    },
    {
      art: "feeds",
      label: "SaaS & data feeds",
      text: "Creating and optimizing data feeds — efficient data workflows that list items across multiple channels at scale.",
      period: "2021 – present",
      org: "Feedonomics → Commerce",
    },
  ],
};


/* ------------------------------------------------------------
   JOURNEY ERAS — NOT CURRENTLY SHOWN
   ------------------------------------------------------------
   The old Journey tab's paragraphs. That tab was merged into
   My eCommerce Journey (drawing + full record), so nothing reads
   this right now. Kept so the "What it taught me" lines can be
   reused elsewhere; delete the whole block if you never will.

   The arc, told as a progression rather than a job list.
   The "what it taught me" lines are the opinionated part —
   make sure each one is something you'd actually say.
------------------------------------------------------------ */

const JOURNEY = {
  throughline:
    "I've been on every side of marketplace product data — buying and merchandising it, selling across channels with it, fixing it for enterprise merchants, and now building the systems that carry it.",

  eras: [
    {
      period: "2013 – 2017",
      org: "Newegg",
      roles: ["Vendor Relationship Specialist → Supervisor", "Product Manager, Recertified Vertical"],
      heading: "Learning commerce from inside the retailer",
      body: [
        "I started in vendor management, running a team of three inside the PM office and monitoring purchase and sale pricing daily against company policy. Then I took P&L ownership of the refurbished systems, consumer electronics, and Apple product verticals, growing them 10% year over year through pricing, promotion, and vendor negotiation.",
        "I also specified and drove development of a contract management system with the engineering team to automate vendor recruiting — it was later adopted by the marketplace team for seller recruitment. That was the first time I defined something for engineers to build rather than just operating what existed.",
      ],
      takeaway: "Commercial judgment came before product judgment. I learned what margin pressure feels like on the operator's side, which is why I'm skeptical of product decisions that look clean on a roadmap and expensive in a P&L.",
    },
    {
      period: "2017 – 2021",
      org: "CPO Commerce",
      roles: ["Content Coordinator", "Senior Marketing Analyst"],
      heading: "Discovering that product data is the product",
      body: [
        "I designed a four-level product taxonomy across every category, which lifted listing quality and conversion and increased sales performance 20%. I ran data migration projects to improve database management and feed efficiency.",
        "Then I moved into analytics — building pricing and sales models, automating reporting and forecasting, and managing channels across Amazon, eBay, Walmart, and Google. I led the onboarding of Target as a new channel and built that business from zero to 20K in daily sales.",
      ],
      takeaway: "This is where the thread actually starts. A taxonomy change moving sales 20% taught me that product data isn't plumbing behind the storefront — it is the storefront, as far as a channel is concerned.",
    },
    {
      period: "2021 – 2025",
      org: "Feedonomics / BigCommerce",
      roles: ["Marketplace Enterprise Feed Manager", "Marketplace Onboarding Feed Manager", "Senior Marketplace Enterprise Feed Manager"],
      heading: "Four years inside enterprise integrations",
      body: [
        "I owned end-to-end enterprise client integrations, optimizing product data feeds for listing accuracy and conversion, and partnered with engineering and UX to troubleshoot API issues. I designed onboarding frameworks for channel partnerships and pushed QA and governance improvements that reduced integration errors.",
        "As technical lead for strategic enterprise accounts I led the Walmart LocalFind / BYOD nationwide pilot across 1,000+ stores and 200K+ product offerings, and led 100+ clients through the Walmart Marketplace migration to OAuth 2.0 with zero critical outages. I delivered a Shopify GraphQL integration upgrade that retained a global enterprise client.",
      ],
      takeaway: "I resolved thousands of these failures by hand. That's the uncomfortable, unglamorous part of my background and it's also the most valuable thing I have — I can tell when an integration spec is wrong by reading it, because I've been on the other end of that mistake.",
    },
    {
      period: "2025 – present",
      org: "Commerce (formerly Feedonomics)",
      roles: ["Technical Project Manager", "Acting product owner, Integration team — May 2026 onward", "Product Operations Manager — Nov 2026 onward"],
      heading: "Building the systems instead of working around them",
      body: [
        "I moved into program work and led the Google Merchant API migration — 5,000+ merchant accounts across three platforms, delivered four days ahead of an immovable external sunset with zero incidents.",
        "In early 2026 I started the discovery work that became the error interpretation framework, and in May I took over product ownership of the Integration team. Since then the team has shipped ads performance reporting and marketplace settlement reporting, and the error framework has gone from workshops to a built system.",
      ],
      takeaway: "The product work came first and the team followed. I wasn't handed a product role — I started solving a product problem and the ownership caught up to it.",
    },
  ],
};


/* Title fields here are the record. Keep them exact. */
const EXPERIENCE = [
  { title: "Product Operations Manager", note: "Leads the Integration team's three engineers; manages cross-domain projects", org: "Commerce (formerly Feedonomics, acquired by BigCommerce)", dates: "Nov 2026 – Present" },
  { title: "Technical Project Manager", note: "Acting product owner, Integration team (from May 2026)", org: "Commerce (formerly Feedonomics, acquired by BigCommerce)", dates: "Nov 2025 – Nov 2026" },
  { title: "Senior Marketplace Enterprise Feed Manager", org: "Commerce (formerly Feedonomics, acquired by BigCommerce)", dates: "Mar 2024 – Nov 2025" },
  { title: "Marketplace Onboarding Feed Manager", org: "Feedonomics / BigCommerce", dates: "Mar 2023 – Mar 2024" },
  { title: "Marketplace Enterprise Feed Manager", org: "Feedonomics / BigCommerce", dates: "Nov 2021 – Mar 2023" },
  { title: "Senior Marketing Analyst", org: "CPO Commerce", dates: "Oct 2020 – Oct 2021" },
  { title: "Content Coordinator", org: "CPO Commerce", dates: "Oct 2017 – Oct 2020" },
  { title: "Product Manager, Recertified Vertical", org: "Newegg", dates: "Apr 2015 – Jun 2017" },
  { title: "Vendor Relationship Specialist → Supervisor", org: "Newegg", dates: "Mar 2013 – Apr 2015" },
];

const EDUCATION = [
  { line: "Master of Arts, Political Science — Iowa State University", year: "2012" },
  { line: "Bachelor of Arts, English — Guangdong University of Foreign Studies", year: "2009" },
];

const FOOTNOTE = "Client and partner-individual names are withheld throughout. Merchants are described by category. All metrics reflect internal reporting at time of writing.";


/* ------------------------------------------------------------
   4. VARIANTS — the personalized links
   ------------------------------------------------------------
   Reach a variant at:   yoursite.com/?for=staples

   Each variant may set:
     greeting  — a line addressed to the recipient (optional)
     lede      — replaces the default LEDE (optional)
     order     — case study ids, in the order you want them
     hide      — case study ids to leave out entirely

   RULE, and this one matters: a variant may only REORDER, SELECT,
   and RE-WORD what is already true elsewhere in this file. Never
   write a new claim, skill, or metric into a variant to better
   match a job description. That is the thing that falls apart in
   the interview, which is the exact moment it has to hold.
------------------------------------------------------------ */

const VARIANTS = {

  // Shown when no ?for= is present.
  default: {
    order: ["error-framework", "channel-reporting", "localfind", "google-mapi", "walmart-oauth", "shopify-tokens"],
  },

  // Worked example — copy this block, rename the key, edit.
  //
  // `tab` (optional) sets which tab the link opens on:
  //   "highlights" | "work" | "about" | "journey" | "outside"
  // Careful: the greeting only lives on the Highlights tab, so
  // setting tab to anything else means the recipient never sees it.
  // Leave `tab` off unless you deliberately want to skip the intro.
  staples: {
    greeting: "For the team at Staples",
    lede: "I build the systems that move catalog, ads, and marketplace data between merchants and channels — and I've spent thirteen years in commerce learning what breaks when they don't.",
    order: ["channel-reporting", "error-framework", "google-mapi", "localfind", "walmart-oauth"],
    hide: ["shopify-tokens"],
  },

  // Example: a role that's heavier on migrations and partner work.
  "platform-migration": {
    greeting: null,
    order: ["google-mapi", "walmart-oauth", "error-framework", "shopify-tokens", "localfind"],
    hide: ["channel-reporting"],
  },
};
