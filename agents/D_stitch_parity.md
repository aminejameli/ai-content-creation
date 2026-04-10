# Workstream D — Stitch Parity Pass

**Status:** not started
**Blocks:** E (state wiring depends on final markup)
**Parallel with:** A, B, C (D1–D3 can run now; D4 blocks on B)

## Goal

Each React page in `src/app` must visually match its corresponding Stitch mockup in `stitch_ai_content_studio/<name>/`. Port any **static visual elements** present in the Stitch HTML that are missing from the React version: badges, dividers, micro-copy, empty states, footer rows, decorative icons, hover overlays.

This is a **visual-only** pass — no new logic, no layout restructuring beyond what Workstreams A and B deliver.

## Sub-tasks

Split so up to four agents can work in parallel without touching each other's files.

### D1 — Landing + Auth

**Files to touch:**
- `src/app/page.tsx`
- `src/app/auth/page.tsx`

**Reference:**
- `stitch_ai_content_studio/landing_page/code.html` + `screen.png`
- `stitch_ai_content_studio/auth_onboarding_refined/code.html` + `screen.png`

**Procedure:**
1. Open the Stitch `code.html` and the React page side-by-side.
2. Walk top-to-bottom. For every section/card/badge in the HTML that isn't in the React page, port it over (with tokens, not hex).
3. For every section that's present but styled differently (spacing, typography scale), align to Stitch.
4. Do **not** restructure responsive breakpoints — that's A/B territory.

---

### D2 — Dashboard + Credits

**Files to touch:**
- `src/app/(app)/dashboard/page.tsx`
- `src/app/(app)/credits/page.tsx`

**Reference:**
- `stitch_ai_content_studio/user_dashboard_refined/code.html` + `screen.png`
- `stitch_ai_content_studio/credits_billing/code.html` + `screen.png`

**Procedure:** same as D1.

---

### D3 — Gallery + Result

**Files to touch:**
- `src/app/(app)/gallery/page.tsx`
- `src/app/(app)/result/page.tsx`

**Reference:**
- `stitch_ai_content_studio/gallery_history/code.html` + `screen.png`
- `stitch_ai_content_studio/result_detail_export/code.html` + `screen.png`

**Procedure:** same as D1. Note: the gallery's featured-card hover-icon row has invalid icons — coordinate with Workstream C so you don't both edit the same line.

---

### D4 — Studio + Settings (runs after B verification)

**Files to touch:**
- `src/app/(app)/studio/page.tsx` (visuals only — B owns layout)
- `src/app/(app)/settings/page.tsx`

**Reference:**
- `stitch_ai_content_studio/ai_studio_improve_prompt_added/code.html` + `screen.png`
- `stitch_ai_content_studio/settings_profile/code.html` + `screen.png`

**Procedure:** B's responsive layout is already present in source as of 2026-04-10. Verify it first, then run the same procedure as D1.

## Files to NOT touch (any sub-task)

- `src/components/Sidebar.tsx`, `src/components/TopNav.tsx`, `src/app/(app)/layout.tsx` — A owns these.
- `src/app/globals.css` — no new CSS.
- `next.config.ts`, `tsconfig.json`, `package.json` — out of scope.

## Hard rules

- **Tokens only.** If Stitch HTML uses `#1a1d29`, map it to the closest token (likely `bg-surface-container-low`). The DESIGN.md has the mapping.
- **No new dependencies.** If Stitch uses a library class, re-implement with Tailwind utilities.
- **No icon additions beyond Material Symbols.** If Stitch references an SVG icon not in Material Symbols, find the closest Material Symbols equivalent.
- **Mark static mock data as `const` at module scope** (already the convention — e.g. `galleryItems` in gallery page). If you need to add new mock data, follow the same pattern.

## Acceptance criteria (per sub-task)

- [ ] At 1440px, the React page is visually indistinguishable from `screen.png` at a glance.
- [ ] All text / headings / badges from the Stitch HTML are present.
- [ ] No hex values introduced (tokens only).
- [ ] `npm run lint` clean on touched files.
- [ ] `npm run build` succeeds.

## Handoff notes

If you find that the Stitch HTML uses a structural feature that *requires* a layout or responsive change, stop and file it here — don't fix it yourself, that crosses A/B boundaries.

- Recovery check on 2026-04-10:
  - A and B code are already present in source even though earlier status docs still said blocked/not started.
  - D1-D4 still have no documented parity pass completed.
  - D4 no longer needs to wait for B implementation, only for B verification.

## Status log

- D1: _not started_
- D2: _not started_
- D3: _not started_
- D4: _not started — blocked on B_
