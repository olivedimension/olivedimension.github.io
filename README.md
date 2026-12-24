# olivedimension.github.io

Personal site for **Olive Liu** — Product Operations Manager in Los Angeles, working on platform and API integrations: marketplace, ads, and catalog data syndication in eCommerce SaaS.

Live at **https://olivedimension.github.io**

---

## How it's built

Plain HTML, CSS, and JavaScript. No framework, no build step, no dependencies. Open `index.html` in a browser and it runs.

```
index.html     page shell
content.js     all content, as structured data
styles.css     design tokens and layout
app.js         renders the page from content.js
images/        profile photo
fonts/         Bricolage Grotesque (headings), SIL Open Font License
```

### Content as data

Every case study, skill, and bio paragraph lives in `content.js` as a structured, tagged object rather than as markup. Case studies are objects with `id`, `tags`, `meta`, and a `body` array of typed blocks, which `app.js` renders.

That choice is what makes the next part possible.

### Audience-aware links

The site isn't one page for everyone. A `VARIANTS` map at the bottom of `content.js` defines tailored versions reachable at `?for=<name>` — each can set a greeting, reorder or hide case studies, and swap the opening line.

Because content is data, a variant is a filter and an ordering, not a forked copy. There's one source of truth.

A variant may only reorder, select, and re-word content that already exists in the file. It never generates a new claim to better match a reader.

### Accessibility

Every text-on-color pairing is checked against WCAG AA (4.5:1 for body text) in light and dark mode; the rules are documented at the top of `styles.css`. Accordions are real buttons with `aria-expanded`, and the scrolling channel strip stops for visitors who ask for reduced motion.

---

## Running it locally

Download or clone, then open `index.html`. That's the whole setup.

---

© Olive Liu
