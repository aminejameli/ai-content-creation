# Agents — UI Integration & Polish

This folder coordinates multiple agents working in parallel on the **UI-only integration & polish pass** for Obsidian AI.

> **No logic. No backend. No new dependencies.** See `CONVENTIONS.md`.

## Files

| File | Purpose |
|---|---|
| `PLAN.md` | Master plan (context, scope, known issues, verification) |
| `CONVENTIONS.md` | Hard rules every agent must follow |
| `A_shell_responsive.md` | **BLOCKING** — responsive sidebar/topnav/layout |
| `B_studio_responsive.md` | Studio page mobile stacking |
| `C_icon_audit.md` | Material Symbols icon verification & fixes |
| `D_stitch_parity.md` | Per-page parity pass against Stitch HTML mockups |
| `E_ui_state_wiring.md` | Local `useState` for tabs, filters, active states, Link hrefs |

## Execution order

```
F (this scaffolding)  ──►  A (shell)  ──┬──►  B (studio)     ──┐
                                        ├──►  C (icons)       ──┼──►  E (state wiring)  ──►  Verification
                                        └──►  D1..D4 (stitch) ──┘
```

- **A blocks B and E** (they touch files A modifies).
- **B, C, D1–D4** can run in parallel once A is merged.
- **E runs last** so it wires onto the final markup.

## How to use (for agents picking up a workstream)

1. Read `PLAN.md` top-to-bottom.
2. Read `CONVENTIONS.md`.
3. Open your workstream brief (e.g. `A_shell_responsive.md`).
4. Check the **Status** section — if another agent already started, coordinate or pick a different brief.
5. Mark `Status: in progress` with your timestamp before editing code.
6. When done, update `Status: complete` with a short note on what was delivered and any follow-ups.
7. Do **NOT** touch files listed under `Files to NOT touch` in your brief.

## Status dashboard

| Workstream | Status | Owner | Notes |
|---|---|---|---|
| F — scaffolding | complete | planner | agents/ folder seeded |
| A — shell responsive | code landed, needs verification | unknown | `SidebarContext`, responsive `Sidebar`, responsive `TopNav`, and `lg:pl-64` app layout already exist in `src/` |
| B — studio responsive | code landed, needs verification | unknown | Studio now stacks below `lg`; state wiring/parity still pending |
| C — icon audit | code landed, verified by lint/build | codex | gallery hover icons fixed; no remaining known invalid icon names from the recovery list |
| D1 — landing + auth parity | not started | — | parallel |
| D2 — dashboard + credits parity | not started | — | parallel |
| D3 — gallery + result parity | not started | — | parallel |
| D4 — studio + settings parity | ready after B verification | — | B layout is already in source; verify before visual parity edits |
| E — state wiring + links | code landed, verified by lint/build | codex | gallery/settings/studio/result now use local state; landing/topnav placeholder links replaced |

## Recovery snapshot

Checked against the repo on **2026-04-10** before resuming work.

- `src/components/SidebarContext.tsx` exists.
- `src/app/(app)/layout.tsx` already wraps with `SidebarProvider` and uses `lg:pl-64 pt-16`.
- `src/components/Sidebar.tsx` already uses `useSidebar()`, mobile backdrop, drawer transform, and closes on nav click.
- `src/components/TopNav.tsx` already uses `left-0 lg:left-64 right-0`, mobile hamburger, mobile search button, hidden desktop search on `<md`, hidden upgrade button on `<sm`, and `toll` for the credit icon.
- `src/app/(app)/studio/page.tsx` already uses the stacked mobile layout from Workstream B.
- Remaining obvious unfinished items in source: gallery tab state, settings section state, studio preset/tier state, result download dropdown, landing `href="#"` cleanup, gallery invalid icons `auto_fix` and `history_edu`.
- Recovery snapshot above is now partially outdated:
  - gallery tab state implemented
  - settings section switch implemented
  - studio preset and tier selection implemented
  - result download dropdown implemented
  - landing and topnav placeholder links replaced
  - gallery invalid icons fixed
