# FINAL 1209 V 009 — Clean Rebuild of LMS

This folder is a fresh, clean build of the LMS project for release testing, re-implementation and deployment.

What this folder contains (starter):
- Minimal login scaffold (index.html)
- `js/` folder with `app.js` and `auth.js` (stubs)
- `data/` with `architecture_schema.json` and config templates
- `PLAN_1209_NEXT_STEPS.md` — a short plan for building the MVP from this clean structure

How to use:
1. Serve the folder (local dev server) and open `index.html` to see the UI.
2. Place `oauth_config.json` into `data/` to enable Google Drive integration.
3. Use `test-handshake.js` (copied to Plan 1208) to validate the config.

Security & notes
- Do NOT commit `oauth_config.json` or `secrets.json`.
- The folder is a minimal skeleton — extend it with the architecture contract found in `architecture_schema.json`.

Signed: Freeza
