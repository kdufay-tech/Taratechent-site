# Security Checklist — Chosen (meditation dial)

Taradome Security Baseline v2.0 · Owner: E. Kiszo Ugokwe · Drafted 2026-12-19

Status vocabulary: NOT RUN (default), PASS, FAIL, BLOCKED (reason required), N/A (reason required). Every PASS names version, environment, date and evidence. Launch-blocking: any FAIL on TSB-01 to 08, 14, 15 or 21.

## TSB control map

| TSB | Applies? | Where / why | Checklist row | Status |
|---|---|---|---|---|
| TSB-01–05 | N/A | No Supabase project, database, views or tenants | — | N/A |
| TSB-06 | N/A | No payments or entitlements | — | N/A |
| TSB-07 | Yes | No secrets in the shipped folder; GitHub push protection | C-01 (PASS), C-11 | NOT RUN (C-11 open) |
| TSB-08 | N/A | No authentication | — | N/A |
| TSB-09 | N/A | No storage buckets | — | N/A |
| TSB-10 | N/A | No server input; client accepts no user input (S-05) | C-05 | NOT RUN |
| TSB-11 | N/A | No sign-in, email, AI or RPC endpoints to rate-limit | — | N/A |
| TSB-12 | Yes | `chosen/netlify.toml` headers | C-02, C-03 | NOT RUN |
| TSB-13 | Yes (reduced) | No npm dependencies or CI; vendored assets pinned by SHA-256 instead | C-12 | NOT RUN |
| TSB-14 | Yes (as PWA) | No native build; MASVS items that apply: no secrets in bundle, exact-build on-device test on iPhone and Android | C-01, C-08 | NOT RUN |
| TSB-15 | N/A | No LLM or agent at runtime | — | N/A |
| TSB-16 | Yes | Only the app's own files cached; old caches deleted | C-06 | NOT RUN |
| TSB-17 | Yes | No personal data collected; page states this; no third-party requests | C-04, C-13 | NOT RUN |
| TSB-18 | N/A | No privileged actions or app logs (Netlify access logs only) | — | N/A |
| TSB-19 | N/A | No database to back up; repo is the backup | C-07 | — |
| TSB-20 | N/A | No personal or payment data; rollback / takedown runbook in Security.md §5 | — | N/A |
| TSB-21 | N/A | No Supabase project, so no advisors to run | — | N/A |
| TSB-22 | Yes | Repo is source of truth for every served file | C-07 | NOT RUN |
| TSB-23–25 | Yes | Agent extensions used to build this app are in the Taradome extension register | C-14 | NOT RUN |

## Checks

| ID | Owner | Setup | Action | Expected | Actual | Evidence | Status | Blocks launch |
|---|---|---|---|---|---|---|---|---|
| C-01 | Claude | Repo at release commit | `grep -rEi "service_role|sk_live|sk_test|whsec_|api[_-]?key|secret|token" chosen/ --exclude-dir=docs` | No matches | No matches (grep over chosen/ excluding docs and binary asset folders) | `grep -rEin` output: NO MATCHES · commit ee20ae5 · local workspace · 2026-12-19 | PASS
| C-02 | Claude | Live URL | `curl -sI http://chosen.taratechent.com` then https | 301 to https; `strict-transport-security` present | | | NOT RUN | Yes (TSB-12) |
| C-03 | Claude | Live URL | `curl -sI https://chosen.taratechent.com/` | CSP, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `referrer-policy: no-referrer`, `permissions-policy` exactly as in netlify.toml | | | NOT RUN | Yes (TSB-12) |
| C-04 | Claude | Headless browser | Load page, start journey, record every request host | Only `chosen.taratechent.com` | Only localhost:8765 requested in headless Chrome (page load + colour change); live check still to run | Playwright request log `hosts {localhost:8765}`, 0 console errors · commit ee20ae5 · local · 2026-12-19 | NOT RUN
| C-05 | Claude | Source | Review every `innerHTML` use | Only fixed constants are written | No `innerHTML` in app.js; pills built with `textContent` | `grep -n innerHTML app.js` → NONE · commit ee20ae5 · 2026-12-19 | PASS
| C-06 | Kiszo / Claude | Installed app, then a new version deployed | Check Cache Storage after update | One cache named with the new version | | | NOT RUN | No |
| C-07 | Claude | After deploy | SHA-256 of live `index.html`, `sw.js` vs commit | Identical | | | NOT RUN | No |
| C-08 | Kiszo | iPhone and Android | Install from Safari / Chrome, open offline (airplane mode), read footer version, run 10-min session | Version matches release; works offline; session ends on its own | | | NOT RUN | Yes (TSB-14) |
| C-09 | Claude | Live page | Find wellbeing notice | Present | | | NOT RUN | No |
| C-10 | Claude | Live page | Find Awakening the Empaths credit | Present | | | NOT RUN | No |
| C-11 | Kiszo | GitHub and Netlify account settings | Confirm 2FA on both; GitHub secret push protection on for the repo | All on | | | NOT RUN | Yes (TSB-07) |
| C-12 | Claude | Repo | Recompute SHA-256 of every vendored font, image and MP3 | Matches Supply Chain.md | 28 assets hashed | `docs/security/asset-hashes.txt` written at commit ee20ae5 (baseline); re-verify at each release | NOT RUN
| C-13 | Claude | Live page | Find "no data collected" statement | Present | | | NOT RUN | No |
| C-14 | Claude | Supply Chain.md | Extension register row present for tools used | Present with versions | | | NOT RUN | No |

## Release log

| Date | Version | Commit | Environment | Deploy | Notes |
|---|---|---|---|---|---|
| 2026-12-19 | 1.0.0 | f792018 | Netlify project `taradome-chosen`, locked behind Netlify team login | 6b26f82379b9f1ecd13dec55 (ready) | First upload; not public |
| 2026-12-19 | 1.0.1 | aafec50 | Same, still locked | 6b26f886ebba98516a7d6c12 (ready) | Breath counter. `curl -sI https://taradome-chosen.netlify.app/` → `401 Unauthorized`, HSTS present (Netlify). C-01 NO MATCHES, C-05 NONE, C-12 hashes OK re-run at aafec50 |

G1 still open: C-02, C-03, C-04, C-07, C-09, C-10, C-13 need the public URL; C-08 (on-device) and C-11 (2FA / push protection) need the owner.
