# Security — Chosen (meditation dial)

Taradome Security Baseline v2.0 · TáraDome Technologies (TáraTech) · Owner: E. Kiszo Ugokwe · Drafted 2026-12-19 · Gate: G0

## 1. App brief (confirmed by owner 2026-12-19)

| Item | Value |
|---|---|
| What it does | A guided audio-visual meditation: a five-colour dial, 12 pre-recorded narration clips, ambient sound synthesised in the browser (Web Audio), sessions of 10, 20 or 30 minutes that end automatically |
| Delivery | Installable web app (PWA, "Add to Home Screen") for iPhone and Android; offline after first load; no app stores |
| Users | General public, no sign-in. Minors and Nigerian data subjects may open it; **no personal data is collected from anyone** |
| Tenancy | None (single public app, no accounts) |
| Data stored | None on any server. No database, forms, cookies, analytics or accounts. On the device: Cache Storage holding the app's own static files only |
| Payments | None |
| AI | None at runtime. Narration was generated once with ElevenLabs (voice "Serena") and ships as static MP3 files |
| Hosting | Netlify, new project for `chosen.taratechent.com`, deployed from `chosen/` in `kdufay-tech/Taratechent-site` (branch `chosen-app`) |
| Third parties at runtime | Netlify only. Fonts are self-hosted (no Google Fonts calls) |
| Content source | The "17 things about being chosen" list is from the Awakening the Empaths video; used with a visible credit line (owner decision 2026-12-19) |

## 2. Pack scope

| Document | Status | Reason |
|---|---|---|
| Security.md | Required | Always |
| Threat Model.md | Required | Always |
| Security Checklist.md | Required | Always |
| Supply Chain.md | Required | Static assets, fonts and audio are third-party inputs |
| Auth.md | N/A | No login of any kind |
| Data Security.md | N/A | No stored data beyond the device's cache of the app's own files (see rule S-06) |
| AI Security.md | N/A | No LLM or agent at runtime |
| Incident Response.md | N/A | No personal or payment data. Rollback / takedown steps are in §5 of this file |

If any of these change (sign-in, analytics, a form, payments, AI), the N/A rows must be re-decided and the missing documents written **before** the change ships.

## 3. Rules — enforcement point and test

| ID | Rule | Enforced in | Test (Checklist row) |
|---|---|---|---|
| S-01 | No secrets in the app. The shipped folder contains only HTML, JS, CSS, fonts, images and MP3s | `chosen/` contents; CI-free static deploy | Grep of `chosen/` for key patterns returns nothing (C-01) |
| S-02 | All traffic HTTPS with HSTS | Netlify + `chosen/netlify.toml` | `curl -I http://…` redirects to https; HSTS header present (C-02) |
| S-03 | Strict security headers: CSP `default-src 'self'`, no third-party origins, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy` denying camera, mic, geolocation, payment | `chosen/netlify.toml` `[[headers]]` | `curl -I` shows each header with the exact value (C-03) |
| S-04 | No runtime third-party requests (no fonts CDN, analytics, trackers, embeds) | CSP from S-03 + self-hosted fonts | Network log of a full page load lists only `chosen.taratechent.com` (C-04) |
| S-05 | No user input is accepted or rendered. Captions and labels are fixed strings set with `textContent` | `index.html` script | Code review: no `innerHTML` with values that are not fixed constants (C-05) |
| S-06 | Offline cache holds only the app's own files, versioned; an old version is deleted on update | `sw.js` | DevTools Application → Cache Storage shows one cache named with the current version; old cache removed after update (C-06) |
| S-07 | Every deployed file matches a commit on `chosen-app` / `main` | Deploy procedure §4 | SHA-256 of live `index.html` and `sw.js` equals the committed file (C-07) |
| S-08 | Visible version string so a device test proves which build is installed | `index.html` footer + `sw.js` `VERSION` | Phone shows the expected version after install (C-08) |
| S-09 | Wellbeing notice: the app is not therapy; points to emergency help | `index.html` footer | Text present on the live page (C-09) |
| S-10 | Content credit to Awakening the Empaths shown on the page | `index.html` footer | Text present on the live page (C-10) |

## 4. Deploy procedure

1. Pull latest `origin/chosen-app` before any deploy (standing rule).
2. Save the current live version locally before overwriting (standing rule).
3. Deploy `chosen/` to the Netlify project for `chosen.taratechent.com` only. Never to `taratechent-site`.
4. After deploy, hard refresh (Ctrl+Shift+R / Cmd+Shift+R). On phones, close and reopen the installed app before judging a change.
5. Run the checklist rows for changed areas and record evidence.

## 5. Rollback and takedown

- Bad deploy: Netlify → project → Deploys → previous deploy → "Publish deploy".
- Content claim or takedown request: lock the project with Netlify password protection (Project configuration → Access & security → Visitor access), so the page and its offline update stop being served, then decide with the owner. Installed copies keep working offline until the user opens them online and the service worker update removes them (`sw.js` handles a `kill` version that clears caches).
- A pause is a pause everywhere: also remove any link to the app from taratechent.com.

## 6. Change log

| Date | Change | By |
|---|---|---|
| 2026-12-19 | Pack drafted at G0 | Claude for E. Kiszo Ugokwe |
