# Plan 1209 — Next Steps & Implementation Roadmap

This file lists the recommended next steps for building a clean and production-ready LMS based on the architecture and schema you provided.

1. Read & Comprehend
   - Review `data/architecture_schema.json` and the `README.md` for design rules, media, and constraints.
   - Confirm the player modes and the required fallback `AUD+TXT` Video-Free format.

2. Minimal Login & Role Selection
   - Expose a login screen (done in `index.html`) with Architect vs Student options.
   - Architect -> create new course; Student -> import/export manager.
   - Day 0: Google Drive access enabled if `oauth_config.json` present.

3. Implement W1 Architect Views (Minimal)
   - Add side panel, Hour cards and one or two modules to demonstrate flow and time budgets.
   - Ensure `lms_content.json` is loaded and editable.

4. W2 Factory Flow (Minimal)
   - Integrate `generate_level5_assets.py` in dry-run mode and `js/factory.js` for the UI control.
   - Provide form to generate one audio and one image placeholder.

5. W3 Player & Sequence
   - Implement plain Video-Free Player with TTS fallback (use speechSynthesis for early testing).
   - Add `l5MediaSequence` import & export to the player.

6. Tests & Release
   - Run `Plan 1208/test-handshake.js` for OAuth config and `RELEASE_CHECKLIST.md` tests.
   - Clean logs & alerts.

7. Documentation & Handoff
   - Add step-by-step runbook for build & deploy.
   - Add Figma & UI design handoff notes.

If this plan is acceptable, I can start implementing W1 architect views and the import flow (student), then wire Google Drive save/load from day 0.

Signed: Freeza
