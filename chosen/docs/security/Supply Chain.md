# Supply Chain — Chosen (meditation dial)

Taradome Security Baseline v2.0 · Owner: E. Kiszo Ugokwe · Drafted 2026-12-19

## 1. Dependency policy

- No npm packages, frameworks or build step. The app is hand-written HTML, CSS and JavaScript in `chosen/`.
- No runtime CDN: every font, image and audio file is vendored into `chosen/` and served from the app's own origin.
- Every vendored asset is listed below with its source, licence and SHA-256. A changed hash without a changed row here is a FAIL of C-12.
- No lockfile, update bot or `npm audit` applies (TSB-13 reduced to hash pinning). If a dependency or build is ever added, add a lockfile, Dependabot and the audit gate first.

## 2. Vendored assets

Filled in when the assets are added (Build stage). Columns: path · source · licence · version · SHA-256.

| Path | Source | Licence | Version | SHA-256 |
|---|---|---|---|---|
| `audio/*.mp3` (12 files) | Generated 2026-12-19 with ElevenLabs, model eleven_v4, voice "Serena — Calm Meditation & Sleep Voice" (library voice) | Per the ElevenLabs plan's commercial-use terms; plan to be confirmed by owner | — | listed in `docs/security/asset-hashes.txt` |
| `fonts/*.woff2` (7 files: Barlow Condensed 500/600, Cormorant Garamond 400/500/400-italic, Jost 400/500, latin subset) | npm `@fontsource/barlow-condensed`, `@fontsource/cormorant-garamond`, `@fontsource/jost` | SIL OFL 1.1 (package.json `license`) | 5.3.1 each | listed in `docs/security/asset-hashes.txt` |
| `img/{coral,amber,teal,violet,blue}.jpg` | Generated 2026-12-19 with ElevenLabs, model gpt-image-2.5-sunburst, 1024×1536, re-encoded to JPEG q80. Original AI artwork, no real people or brands | Per the ElevenLabs plan's terms for generated images; plan to be confirmed by owner | — | listed in `docs/security/asset-hashes.txt` |
| `icons/*.png` | Drawn in-house (Python/Pillow) | TáraDome Technologies | — | listed in `docs/security/asset-hashes.txt` |

## 3. Signing keys and secrets

None. A PWA needs no signing key. The app holds no API keys; ElevenLabs was used only at authoring time through the owner's account and is not called by the app.

## 4. Hosting and accounts

| Service | Use | Where access lives |
|---|---|---|
| GitHub `kdufay-tech/Taratechent-site` | Source of truth (`chosen/`) | Owner's GitHub account (2FA: C-11) |
| Netlify project for `chosen.taratechent.com` | Static hosting | Owner's Netlify team (2FA: C-11) |
| Cloudflare DNS `taratechent.com` | CNAME `chosen` → Netlify | Owner's Cloudflare account |

## 5. Agent-extension register (TSB-23 to TSB-25)

This app was authored with Claude (claude.ai) using these connectors and skills. They run at authoring time only; none ship in the app.

| Extension | Type | Used for | Version / commit | Vetting |
|---|---|---|---|---|
| ElevenLabs connector | MCP server (claude.ai connector) | Narration audio | Connector as provided 2026-12-19 | Per Taradome extension register — NOT RUN for this app (C-14) |
| Desktop Commander | Local MCP server | Download of generated assets onto the owner's PC | As installed on surfacepro11 | Per Taradome extension register — NOT RUN (C-14) |
| taradome-security-gate | Skill (account) | This pack | Account copy; authoritative copy in `kdufay-tech/taradome-skills` | Owner-authored |
