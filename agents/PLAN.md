# UI Integration & Polish Plan — Obsidian AI

> Mirror of the master plan at `C:\Users\Mr Aminos\.claude\plans\synthetic-growing-starfish.md`. Kept here so agents working in the repo have the plan on hand. If the two ever drift, the file in `.claude/plans/` is canonical.

## Context

The Next.js 16 / React 19 / Tailwind v4 app has **all 9 pages already built** against the Stitch design mockups in `stitch_ai_content_studio/`. What's missing is the "last mile": the shell was built desktop-first with hardcoded widths, a handful of icon names don't exist in Material Symbols, and several pages have minor inconsistencies against the Stitch source. No logic/business wiring is in scope — this plan delivers a **visually complete, responsive, icon-clean UI** that's ready for a later backend/integration phase.

## Scope (strict)

- **IN scope**: layout/responsive fixes, icon corrections, visual polish, missing static UI elements from Stitch designs, Link/href wiring between pages (no handlers), `agents/` scaffolding.
- **OUT of scope**: form submission, state management, API calls, auth, payments, image uploads, business `onClick` logic, tests.

## Critical Files

### Shell (desktop-only today, must become responsive)
- `src/app/(app)/layout.tsx:9` — `<main className="ml-64 pt-16">` hard-coded 256px margin.
- `src/components/Sidebar.tsx:18` — `h-screen w-64 fixed left-0 top-0`, always visible.
- `src/components/TopNav.tsx:7` — `w-[calc(100%-16rem)]` breaks when sidebar is hidden.

### Pages
- `src/app/page.tsx` — landing (372 lines)
- `src/app/auth/page.tsx` — split-screen signup (187 lines)
- `src/app/(app)/dashboard/page.tsx` — 273 lines
- `src/app/(app)/studio/page.tsx` — 209 lines — **worst responsive offender**
- `src/app/(app)/gallery/page.tsx` — 160 lines
- `src/app/(app)/credits/page.tsx` — 246 lines
- `src/app/(app)/result/page.tsx` — 161 lines
- `src/app/(app)/settings/page.tsx` — 202 lines

### Design reference
- `stitch_ai_content_studio/<screen>/code.html` — Tailwind HTML exported from Stitch.
- `stitch_ai_content_studio/<screen>/screen.png` — visual target.
- `stitch_ai_content_studio/lumina_axiom/DESIGN.md` — design system spec.

### Design system
- `src/app/globals.css` — tokens and custom utilities. **Reuse, don't add new CSS.**

## Known Issues

1. **App shell is desktop-only.** Sidebar + TopNav + AppLayout assume ≥1024px.
2. **Studio page panels don't collapse.** Two fixed `w-80` (320px) panels around a flex-1 center.
3. **Suspect Material Symbols names:**
   - `TopNav.tsx:49` — `token` (likely invalid → swap to `toll` or `paid`)
   - `gallery/page.tsx:106` — `auto_fix` (→ `auto_fix_high`), `history_edu` (→ `history`)
   - Dashboard quick actions (`add_box`, `account_tree`, `explore`) — verify
   - Landing `groups`, `check_circle` — verify
4. **Stitch design deltas.** Minor static elements missing per page — parity pass needed.
5. **Dead links & missing filter state.** Gallery tabs, settings left-nav, studio presets hardcoded as `active: true`. Fixable with local `useState` only.
6. **Raw `<img>` tags** from Google CDN. Add `loading="lazy"` / `decoding="async"` only — do **not** migrate to `next/image` (config change out of scope).

## Workstreams

- **A — Responsive Shell** (BLOCKING) — sidebar drawer + topnav anchors + layout padding. See `A_shell_responsive.md`.
- **B — Studio Responsive** — stack panels below `lg`. See `B_studio_responsive.md`.
- **C — Icon Audit** — verify + fix every Material Symbol reference. See `C_icon_audit.md`.
- **D — Stitch Parity** — D1 landing+auth, D2 dashboard+credits, D3 gallery+result, D4 studio+settings. See `D_stitch_parity.md`.
- **E — UI State Wiring** — local `useState` for tabs/filters/active states + Link hrefs. See `E_ui_state_wiring.md`.

## Execution Order

1. **F** — agents/ scaffolding (this folder) ✅
2. **A** — responsive shell (implemented in source, verify before further shell edits)
3. **B** — studio responsive (implemented in source, verify before parity/state work)
4. **C, D1–D4** — in parallel
5. **E** — state wiring (depends on C + D)
6. Verification pass

## Recovery Notes

This plan was checked against the repo on **2026-04-10** because the status files had drifted from the code.

- Workstream **A** is already present in source:
  - `src/components/SidebarContext.tsx`
  - `src/components/Sidebar.tsx`
  - `src/components/TopNav.tsx`
  - `src/app/(app)/layout.tsx`
- Workstream **B** is also already present in source:
  - `src/app/(app)/studio/page.tsx` uses the stacked mobile layout and `lg:` desktop restoration from the brief.
- Workstream **C** is only partially reflected in source:
  - fixed: `TopNav` credit icon now uses `toll`
  - fixed: studio uses `auto_fix_high`
  - still pending: gallery hover icons include `auto_fix` and `history_edu`
- Workstream **E** has not started:
  - `studio/page.tsx` still has hardcoded `active: true`
  - `settings/page.tsx` still has hardcoded `active: true`
  - landing page and `TopNav` still contain several `href="#"` placeholders

Treat A/B as **recovered implementation**, not fresh work. Verify them first, then continue with C/D/E.

## Verification

1. `npm run dev` — no console errors, no hydration warnings.
2. `npm run lint` — clean.
3. `npm run build` — production build succeeds.
4. Chrome DevTools at **375 / 768 / 1024 / 1440** on every route. No horizontal scroll.
5. Icon check — no empty squares.
6. Stitch parity — visual diff against `screen.png` at 1440px.
7. Link sanity — every CTA and gallery card navigates.
8. Interactive state — gallery tabs, studio presets, settings left-nav all swap on click.

## Non-Goals

- No backend calls, no form submission, no auth, no payments.
- No new dependencies.
- No `next/image` migration.
- No tests, no Storybook.
- No light-mode variant.
- No accessibility overhaul beyond trivial `aria-label` additions.
