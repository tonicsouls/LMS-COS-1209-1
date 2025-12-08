# LMS ARCHITECTURE BACKEND SPEC V1.0

**Version:** 1.0
**Date:** December 7, 2025
**Purpose:** Complete architecture specification that any frontend (HTML, Figma, React, etc.) can plug into
**Status:** W1 Architecture Lock-ready

This document contains the full specification we discussed (L1-L5 hierarchy, media types, API contracts, views, workflows, and UI handoff notes). It is intended for engineers and designers who will implement the architecture.

Refer to `data/architecture_schema_full.json` for the formal contract.

Key constraints and implementation notes:
- Course duration: 240 minutes (4 hours). Locked.
- Hours: 4. Locked.
- L5 sequence schema details are provided in the JSON schema.
- The Video-Free player is the default output and must always be supported.
- All service/API keys must be saved in `data/secrets.json` and never committed.

---
Additional sections from the original architecture have been saved into the same folder. Read and follow the requirements for initial MVP implementation.

Signed: Freeza
