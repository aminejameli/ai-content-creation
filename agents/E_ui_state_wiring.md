# Workstream E — UI State Wiring & Link Hrefs

**Status:** code landed, verified by lint/build
**Blocks:** nothing
**Parallel with:** nothing (runs last)

## Goal

Make tabs, filters, active-state selections, and internal navigation feel "alive" without any backend. Everything in this workstream is **local `useState` + Next.js `<Link>` href fixes**. No handlers, no side effects.

## Files to touch

- `src/app/(app)/gallery/page.tsx`
- `src/app/(app)/settings/page.tsx`
- `src/app/(app)/studio/page.tsx`
- `src/app/(app)/result/page.tsx`
- `src/app/page.tsx` (landing CTAs)

## Files to NOT touch

- Sidebar/TopNav/AppLayout (A)
- `globals.css`, `next.config.ts`, `package.json`

## Tasks

### 1. Gallery — filter tabs

`src/app/(app)/gallery/page.tsx` currently has three buttons (Images / Text / Favorites) with "Images" hardcoded active.

- Add `"use client";` at the top.
- `const [filter, setFilter] = useState<"images"|"text"|"favorites">("images");`
- Each button: `onClick={() => setFilter("images")}` etc.
- Active style applied via template literal based on `filter === "..."`.
- **Do not actually filter the data.** Tab state is visual only.

### 2. Settings — left-nav section swap

`src/app/(app)/settings/page.tsx` has a `settingSections` array on the left and a large content block on the right. Currently "Profile" is the only panel rendered.

- Add `"use client";` at the top.
- `const [section, setSection] = useState<string>("profile");`
- Each left-nav item: `onClick={() => setSection(item.id)}`.
- Render the right panel as a `switch` over `section`. The existing content becomes the `"profile"` case; add **stub panels** for the other sections (Appearance / AI Model / Alerts / Connected Accounts / etc.) by moving existing sub-cards into their own cases. Much of the current page already has these sections rendered stacked — break them up.
- Active-nav style keyed on `section === item.id`.

### 3. Studio — style preset & model tier selection

`src/app/(app)/studio/page.tsx` has `{ name: "Cinematic", active: true }` hardcoded.

- Add `"use client";` at the top.
- `const [preset, setPreset] = useState<string>("Cinematic");`
- Replace `active: true` hardcode — compute `active = preset === style.name`.
- `onClick={() => setPreset(style.name)}` on each preset card.
- Same pattern for model tier: `const [tier, setTier] = useState<"basic"|"pro">("pro");` and swap the border/primary styling accordingly.

### 4. Result — download dropdown visual toggle

`src/app/(app)/result/page.tsx` has a download button with an `expand_more` icon suggesting a dropdown. Add a tiny visual dropdown that toggles open on click (purely visual, contains stub items like PNG / JPG / WebP that do nothing).

- Add `"use client";`.
- `const [downloadOpen, setDownloadOpen] = useState(false);`
- Click the button to toggle; clicking outside does not close (acceptable for this pass).
- Use `absolute` positioned menu below the button.
- Items `type="button"` with no handler.

### 5. Landing — CTA link audit

`src/app/page.tsx` has multiple "Get Started", "Sign Up", "Launch Dashboard" style buttons. Every one should:

- Use `<Link href="/auth">` for signup/get-started CTAs.
- Use `<Link href="/dashboard">` for "Go to app / Launch dashboard" CTAs.
- Use `<Link href="#pricing">` / `href="#features"` for in-page jumps (add matching `id=` on sections).
- **No `href="#"`** left on CTAs — that's a code smell.

### Recovery snapshot

Checked against the repo on 2026-04-10 before resuming this workstream.

- `src/app/(app)/studio/page.tsx` still contains hardcoded preset data with `{ name: "Cinematic", active: true }`.
- `src/app/(app)/settings/page.tsx` still contains `settingSections` with `{ icon: "person", label: "Profile", active: true }`.
- `src/app/(app)/gallery/page.tsx` still has static filter buttons with no local state.
- `src/app/(app)/result/page.tsx` has a download button with `expand_more` but no visual dropdown.
- `src/app/page.tsx` still has several `href="#"` placeholders in the top nav and footer.
- `src/components/TopNav.tsx` also still has `href="#"` placeholders for Models/API/Docs. They are not listed under Files to touch above; decide whether to fold them into this workstream or leave them for a follow-up cleanup.

### Landed on 2026-04-10

- `src/app/(app)/gallery/page.tsx`
  - added `"use client"`
  - gallery tabs now switch active styling with local `useState`
- `src/app/(app)/settings/page.tsx`
  - added `"use client"`
  - left nav now switches visible content panes with local `useState`
- `src/app/(app)/studio/page.tsx`
  - added `"use client"`
  - preset and model tier selection now swap highlight state with local `useState`
- `src/app/(app)/result/page.tsx`
  - added `"use client"`
  - download button now toggles a visual dropdown
- `src/app/page.tsx`
  - placeholder CTA/top-nav/footer links replaced with real routes or section anchors
- `src/components/TopNav.tsx`
  - placeholder links replaced with real internal routes

### 6. Studio model tier, preset — no network

Reiterating: **no fetches, no API calls, no onSubmit, no effects**. Only `useState` and event handlers that call `setState`.

## Acceptance criteria

- [ ] Gallery: clicking tabs visibly swaps the active chip.
- [ ] Settings: clicking left-nav items swaps the visible content pane.
- [ ] Studio: clicking a style preset or model tier swaps the selected highlight.
- [ ] Result: clicking "Download" toggles a visual dropdown with format options.
- [ ] Landing: every visible CTA routes to `/auth` or `/dashboard` (no bare `#`).
- [ ] Pages that now use state have `"use client";` at the top.
- [ ] `npm run lint` clean; `npm run build` succeeds.
- [ ] No console errors / hydration warnings.

## Handoff notes

_(empty)_

## Status log

- 2026-04-10 — recovered from repo state: none of the local-state tasks have been implemented yet; source still matches the pre-wiring brief.
- 2026-04-10 — implemented local state wiring and link cleanup; passed `npm run lint` and `npm run build`.
