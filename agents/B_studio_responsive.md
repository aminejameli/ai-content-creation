# Workstream B — Studio Page Responsive Rework

**Status:** code landed, needs verification
**Blocks:** D4 (studio parity pass should happen after layout settles)
**Parallel with:** C, D1–D3

## Goal

Make `src/app/(app)/studio/page.tsx` work on all widths. Today it's a hard 3-column flex with two fixed 320px panels that overflow the viewport below ~1024px.

## Files to touch

- `src/app/(app)/studio/page.tsx` — **only this file**.

## Files to NOT touch

- Anything else.

## Requirements

### 1. Root container

Current:
```tsx
<div className="h-[calc(100vh-4rem)] overflow-hidden flex">
```

Change to:
```tsx
<div className="flex flex-col lg:flex-row lg:h-[calc(100vh-4rem)] lg:overflow-hidden">
```

### 2. Left panel (Generation Controls)

Current:
```tsx
<section className="w-80 h-full border-r border-outline-variant/5 bg-surface-container-low p-6 flex flex-col gap-6 overflow-y-auto no-scrollbar">
```

Change to:
```tsx
<section className="w-full lg:w-80 lg:h-full lg:flex-shrink-0 border-b lg:border-b-0 lg:border-r border-outline-variant/5 bg-surface-container-low p-4 md:p-6 flex flex-col gap-6 lg:overflow-y-auto no-scrollbar">
```

### 3. Center panel (Workspace)

Current:
```tsx
<section className="flex-1 bg-surface-dim p-8 flex flex-col items-center justify-center relative overflow-hidden">
```

Change to:
```tsx
<section className="flex-1 bg-surface-dim p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[60vh] lg:min-h-0">
```

Inner preview: `max-w-4xl aspect-[16/10]` → `w-full max-w-4xl aspect-[16/10]` (already correct, verify).

### 4. Right panel (Refinement)

Current:
```tsx
<section className="w-80 h-full border-l border-outline-variant/5 bg-surface-container-low p-6 flex flex-col gap-6 overflow-y-auto no-scrollbar">
```

Change to:
```tsx
<section className="w-full lg:w-80 lg:h-full lg:flex-shrink-0 border-t lg:border-t-0 lg:border-l border-outline-variant/5 bg-surface-container-low p-4 md:p-6 flex flex-col gap-6 lg:overflow-y-auto no-scrollbar">
```

### 5. Bottom actions block (inside right panel)

The `mt-auto` on the approve-button group assumes flex column fills vertical space. On mobile, the right panel is short; `mt-auto` will push the approve button far down. Wrap the current `<div className="mt-auto space-y-3">` in `lg:mt-auto mt-6 space-y-3` so mobile gets a fixed top margin.

### 6. Preserve exact desktop look

Test at 1440px: header, both panels, workspace, and progress bar should be pixel-identical to pre-change.

## Acceptance criteria

- [ ] At 375px: three sections stack vertically (prompt controls → workspace → refinement), no horizontal scroll, normal page scroll works.
- [ ] At 768px: still stacked (studio needs real estate), readable, no overflow.
- [ ] At 1024px: three-column layout kicks in, matches current desktop design.
- [ ] At 1440px: no regression.
- [ ] Workspace center panel shows the empty-state placeholder at all widths.
- [ ] Progress bar below the workspace is visible at all widths.
- [ ] `npm run lint` clean; `npm run build` succeeds.

## Handoff notes

- Recovery check on 2026-04-10 found the responsive layout already implemented in `src/app/(app)/studio/page.tsx`.
- Still intentionally unfinished in that file:
  - preset selection remains hardcoded via `active: true`
  - model tier selection is still static
  - those belong to Workstream E, not B
- D4 can proceed after verifying the current stacked/mobile layout is stable.

## Status log

- 2026-04-10 — recovered from repo state: stacked mobile layout and restored `lg:` desktop layout already present; pending verification.
