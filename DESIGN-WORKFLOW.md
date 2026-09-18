# Design workflow — taratechent.com & taradomefilms.com

Design work on these pages runs through the `taradome-web-design` plugin: Emil
Kowalski's design engineering, the taste skill for visual direction, Impeccable
for the typography/spacing/hierarchy audit, and a `taradome-site-build` workflow
that sequences them.

## One-time setup

```bash
# 1. The design toolkit (skills)
claude plugin marketplace add https://github.com/kdufay-tech/taradome-plugins
claude plugin install taradome-web-design@taradome

# 2. Impeccable project context — writes DESIGN.md and PRODUCT.md for this repo
claude
/impeccable init

# 3. Figma, only if working from a design file
claude plugin install figma@claude-plugins-official
#    then restart Claude Code, open /plugin, and authorize in the browser
```

Playwright is already wired up: [`.mcp.json`](.mcp.json) in this repo declares
the server, so a session started here picks it up. Confirm with `/mcp` and ask
for a screenshot to verify browser access.

Full detail, including the optional Impeccable detector hooks:
[taradome-web-design README](https://github.com/kdufay-tech/taradome-plugins/blob/main/taradome-web-design/README.md).

## This site

Hand-written static HTML, no build step. Styles and scripts are inline in each
file.

| File | Serves |
| --- | --- |
| `index.html` | taratechent.com |
| `taradomefilms.html` | taradomefilms.com |
| `googlee137217680d5b110.html` | Search Console verification — do not touch |

Preview locally (Playwright drives this URL):

```bash
python3 -m http.server 8000     # http://localhost:8000
```

Deployed via Netlify (`.netlify/netlify.toml`).

Because everything is inline in one file per page, ask for **surgical edits to
named sections**, not a rewrite of `index.html` — a full-file regeneration
quietly drops the SEO block, the Open Graph tags, the inline SVG favicon and the
structured data at the top of the file.

## Running it

Ask for the work in plain language; `taradome-site-build` picks it up and applies
the house precedence rule — **your brief beats the existing brand system, which
beats the design skills' own taste**, with accessibility non-negotiable
throughout.

For a new page or a full redesign, give it the brief:

> Build a responsive **[page type]** for **[audience]**. The main goal is
> **[the one action]**. Include **[sections]** and use **[real copy, images,
> brand assets]**.
>
> References: **[2–3 URLs or screenshots, and what I like about each]**.
> Figma frame: **[link, or "none"]**.
> Visual direction: **[mood, typography, colours, motion]**.
>
> Run a local preview and use Playwright to test desktop and mobile layouts,
> navigation, buttons and form validation. Check keyboard access and
> reduced-motion behaviour. Take screenshots, fix visible problems and show the
> updated result. Ask before publishing.

On the existing site:

> Audit this site with Impeccable. Fix the biggest design and usability issues,
> then retest with Playwright and show updated screenshots.

## Before publishing

Deploys are a separate, explicit step — the workflow stops before them. Check by
hand first:

- [ ] The main action works end to end, clicked by a human.
- [ ] The three ecosystem pillar links still point at taradome.com,
      taradomemusik.com and taradomefilms.com.
- [ ] SEO head block intact: title, description, canonical, Open Graph, Twitter
      card, theme colour, favicon.
- [ ] Mobile fits — no horizontal scroll, no clipped text.
- [ ] Body text readable at arm's length on a phone.
- [ ] Claims about TaraTech's services, TaraPad and the roster are factually
      accurate.
