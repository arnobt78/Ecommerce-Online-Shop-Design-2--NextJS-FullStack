# Decision Log

Append-only.

| Timestamp | Agent | Decision | Rationale | Linked REQ |
|---|---|---|---|---|
| 2026-12-31 | primary | Bootstrap Cycle `C1` because `.agile-v/` did not exist | Protocol section 1.2 initial bootstrap | n/a |
| 2026-12-31 | primary | Record as-built baseline requirements `REQ-0001`–`REQ-0008` | User chose baseline recording; no new feature work until tasks are assigned | REQ-0001–REQ-0008 |
| 2026-12-31 | primary | Do not modify implementation code during bootstrap | User instruction and approved plan | n/a |
| 2026-12-31 | primary | Defer persistent development branch creation until the first implementation task | User decision; only `main` exists today | n/a |
| 2026-12-31 | primary | Record analysis findings as risks, not approved remediations | User asked to wait for assigned tasks | RISK-0001–RISK-0014 |
| 2026-12-31 | primary | Leave `AGENTS.md` and `docs/AGILE_V_PROTOCOL.md` unchanged | Governing instructions did not change | n/a |
| 2026-12-31 | primary | Do not claim runtime, lint, test, or build verification | `node_modules` and lockfile are absent; no checks were run | n/a |
| 2026-12-31 | primary | Keep `preview-branch` after squash merge | User confirmation during verify/review/integrate planning | n/a |
| 2026-12-31 | primary | Normalize ACE/GARANT/LOOP/SKRUF brand casing | Brand filter listed duplicate case variants; distinct brands were in approved catalog scope | REQ-0001 |
| 2026-12-31 | primary | Do not treat proxy response-header language as a confirmed SSR defect | Cookie and Accept-Language produced localized SSR HTML; Next copies leftover middleware headers onto the request | REQ-0006 |
| 2026-12-31 | primary | Do not block commit solely on Node `26.x` engines | Local runtime is `26.15.1`; Vercel bulletin says managed Node 26 Functions/Builds were patched to 26.15.1; engines `26.x` was approved scope | n/a |
