# Taratechent-site

Static sites for **taratechent.com** (`index.html`) and **taradomefilms.com**
(`taradomefilms.html`). No build step — styles and scripts are inline in each
file. Deployed via Netlify.

Preview locally:

```bash
python3 -m http.server 8000     # http://localhost:8000
```

## Design work

Design and redesign work runs through the Taradome design toolkit — see
[DESIGN-WORKFLOW.md](DESIGN-WORKFLOW.md) for setup and the house workflow.
Playwright is pre-wired in [`.mcp.json`](.mcp.json).

Edit named sections surgically rather than regenerating a whole file: the SEO
head block, Open Graph tags, inline SVG favicon and structured data live at the
top of `index.html` and are easy to lose in a rewrite.
