# Threat Model — Chosen (meditation dial)

Taradome Security Baseline v2.0 · Owner: E. Kiszo Ugokwe · Drafted 2026-12-19 · Gate: G0

Scope: a static PWA with no accounts, no stored data and no runtime AI or payments. The realistic risks are to integrity of what is served, privacy of visitors through third-party requests, cache behaviour on phones, and content rights.

## A. Abuse paths (possible risks — none confirmed)

| # | Actor | Precondition | Harm | Protection | Test | Owner |
|---|---|---|---|---|---|---|
| T1 | Attacker with access to the Netlify or GitHub account | Stolen password / token | Malicious script served to every visitor and cached offline on phones | 2FA on GitHub and Netlify; CSP `default-src 'self'` limits exfiltration; deploy only from committed files (S-07) | C-11 (2FA inspected), C-07 (hash match) | Kiszo |
| T2 | Third-party host (fonts CDN, analytics) | A runtime request to another origin | Visitor IP / usage leaked to a third party; offline breaks | No third-party origins; fonts self-hosted; CSP blocks others (S-03, S-04) | C-03, C-04 | Claude / Kiszo |
| T3 | Stale or broken service worker | A bad build gets cached | Users stuck on a broken or old version offline | Versioned cache, old caches deleted on activate, HTML network-first; `kill` version available (Security.md §5) | C-06, C-08 | Claude |
| T4 | Clickjacking / framing site | Page embedded in another site | Misleading UI around the app | `frame-ancestors 'none'`, `X-Frame-Options: DENY` | C-03 | Claude |
| T5 | Rights holder (Awakening the Empaths) | Objects to use of the 17-point list | Takedown request, reputational harm to TáraDome | Visible credit (S-10); takedown runbook (Security.md §5); owner accepted this risk 2026-12-19 | C-10 | Kiszo |
| T6 | Hot-linker / scraper | Direct links to the MP3s and images | Bandwidth cost on Netlify | Small assets (~3.5 MB audio); Netlify usage reviewed monthly | Netlify usage page reviewed | Kiszo |
| T7 | Vulnerable visitor | Themes include depression, addiction, betrayal | Distress without a route to help | Wellbeing notice with emergency guidance (S-09); no claims of therapy or healing | C-09 | Kiszo |
| T8 | Supply-chain input (fonts, images, audio) | Tampered or unlicensed asset | Malicious font file or rights claim | Assets from named sources with recorded SHA-256 and licence (Supply Chain.md) | C-12 | Claude |

## B. Confirmed findings

None yet. Findings found during testing are recorded here with date and evidence, kept separate from the possible risks above.

## C. Deviations from TSB defaults

None. Controls marked N/A in the Checklist are not deviations: they do not apply to an app with no backend, accounts or data.
