# Workstream C — Icon Audit & Fix

**Status:** code landed, verified by lint/build
**Blocks:** nothing
**Parallel with:** A, B, D1–D3

## Goal

Every `<span className="material-symbols-outlined">NAME</span>` in the codebase must render a real, filled glyph. Empty squares (missing icon names) are the most common complaint. Audit all icons, swap any invalid names, and verify consistent sizing.

## Files to touch (known issues)

- `src/components/TopNav.tsx`
- `src/app/(app)/gallery/page.tsx`
- `src/app/(app)/dashboard/page.tsx`
- `src/app/page.tsx`
- Potentially others — audit the full tree.

## Files to NOT touch

- `src/app/globals.css` (no new CSS)
- `src/app/layout.tsx` (font loader stays put)

## Reference

- Catalog: https://fonts.google.com/icons (filter: Material Symbols Outlined)
- Only names listed in that catalog are valid. Older Material Icons names (e.g. `auto_fix`, `add_circle_outline`) may not resolve in the Symbols font.

## Known-suspect icons (must verify & fix if invalid)

| File:line | Current name | Suggested replacement | Reason |
|---|---|---|---|
| `src/components/TopNav.tsx:49` | `token` | `toll` or `paid` | `token` not in Symbols set |
| `src/app/(app)/gallery/page.tsx:106` | `auto_fix` | `auto_fix_high` | `auto_fix` is base name, not a glyph |
| `src/app/(app)/gallery/page.tsx:106` | `history_edu` | `history` | `history_edu` exists but wrong semantics (it's a book icon) |
| `src/app/(app)/dashboard/page.tsx:6` | `add_box` | verify | likely valid |
| `src/app/(app)/dashboard/page.tsx:13` | `account_tree` | verify | likely valid |
| `src/app/(app)/dashboard/page.tsx:20` | `explore` | verify | valid |
| `src/app/page.tsx:167` | `groups` | verify | likely valid |
| `src/app/page.tsx:218` | `check_circle` | verify | valid |

## Procedure

### Step 1 — extract all icon names

Use Grep on the full `src/` tree:

```
pattern: material-symbols-outlined[^>]*>([a-z_]+)
```

Build a unique list. Compare each to the Material Symbols catalog.

### Step 2 — also check **data-driven** icon props

These are arrays/objects where an icon name is passed as a string:
- `src/app/(app)/dashboard/page.tsx` — `quickActions[].icon`, `efficiencyStats` (check if any use icon)
- `src/app/(app)/credits/page.tsx` — `plans[].icon`, `usageHistory[].icon`
- `src/app/(app)/settings/page.tsx` — `settingSections[].icon`, `connectedAccounts[].icon`, `alertSettings[].icon`
- `src/components/Sidebar.tsx` — `navItems[].icon`

Grep pattern: `icon:\s*"([a-z_]+)"`

### Step 3 — replace invalid names

For each invalid name, pick the closest semantic match from Material Symbols. Reference table above as starting point. When in doubt, prefer a name that exists over an aesthetic preference.

### Step 4 — check consistency of filled/outlined usage

Filled icons use `style={{ fontVariationSettings: "'FILL' 1" }}`. Don't change this — just verify we aren't mixing filled/outlined awkwardly within the same component.

### Step 5 — sanity check sizes

We use `text-sm`, `text-lg`, `text-xl`, `text-[14px]`, `text-[16px]`, `text-[80px]`, `text-[120px]` for icon sizing (font-size → glyph size in Material Symbols). That's fine. Don't touch.

## Acceptance criteria

- [ ] Every icon name in source is in the Material Symbols Outlined catalog.
- [ ] No empty squares at runtime on any page.
- [ ] Known-suspect list (above) resolved.
- [ ] `npm run lint` clean; `npm run build` succeeds.
- [ ] Visual spot-check of TopNav credit pill, gallery featured-item hover row, dashboard quick actions, credits pricing cards.

## Handoff notes

Log any icon that's visually wrong but not broken (e.g. "the sidebar dashboard icon could be clearer as X") so Workstream D (parity) or a later design pass can address.

- Recovery check on 2026-04-10 found these fixes already landed in source:
  - `src/components/TopNav.tsx`: `token` has already been replaced with `toll`
  - `src/app/(app)/studio/page.tsx`: `auto_fix_high` is already in use
- Still pending in source:
  - none from the original recovery list
- Landed on 2026-04-10:
  - `src/app/(app)/gallery/page.tsx`: `auto_fix` -> `auto_fix_high`
  - `src/app/(app)/gallery/page.tsx`: `history_edu` -> `history`

## Status log

- 2026-04-10 — recovered from repo state: partial icon cleanup is present, but full audit still outstanding.
- 2026-04-10 — completed remaining known icon cleanup and passed `npm run lint` plus `npm run build`.
