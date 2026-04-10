# Conventions — Hard Rules for All Agents

These rules are **non-negotiable** for this UI pass. Violating them produces rework.

## 1. UI-only

- No `fetch`, no API calls, no server actions, no mutations.
- No auth, payments, uploads, form submission.
- No `onSubmit`, no `onClick` handlers that do anything beyond local `useState` toggles.
- Interactive state (tab selection, preset selection, active nav item) via **local `useState`** only.
- Buttons that *look* like they submit should still carry `type="button"` so nothing breaks.

## 2. No new dependencies

- Do **not** add shadcn/ui, Radix, Headless UI, Framer Motion, react-icons, lucide, clsx, tailwind-merge, or anything else.
- Do not run `npm install`.
- Icons: **Material Symbols Outlined only** (already loaded via Google Fonts in `src/app/layout.tsx`).
- Styling: **Tailwind v4 utilities + tokens from `src/app/globals.css` only**. Do not add new CSS classes unless absolutely required; reuse `.ai-pulse-gradient`, `.recessed-input`, `.glass-panel`, `.obsidian-shadow`.

## 3. Tokens, not hex

Use the design-system color tokens defined in `src/app/globals.css`:
`bg-surface`, `bg-surface-container`, `bg-surface-container-low`, `bg-surface-container-high`, `bg-surface-container-highest`, `bg-surface-variant`, `bg-surface-dim`, `bg-surface-bright`, `text-on-surface`, `text-on-surface-variant`, `text-outline`, `text-primary`, `bg-primary`, `bg-primary-container`, `text-on-primary`, `bg-tertiary`, `bg-tertiary-container`, `text-tertiary`, `border-outline-variant`, etc.

**Never** hard-code `#hex`, `rgb(...)`, or arbitrary Tailwind colors like `bg-slate-900`, `text-gray-500`. The only exception is the `rgba(...)` shadows already in use (e.g. `shadow-[0_0_15px_rgba(99,102,241,0.2)]`) — reuse those patterns, don't invent new colors.

## 4. Responsive breakpoints

Project standard:
- Mobile first: default classes target `<640px`.
- `sm:` ≥640px
- `md:` ≥768px
- `lg:` ≥1024px — **the sidebar appears at this breakpoint**
- `xl:` ≥1280px
- `2xl:` ≥1536px

Target widths for manual QA: **375, 768, 1024, 1440**.

## 5. Next.js patterns

- Pages under `src/app/(app)/*` are **server components by default**. If a page adds `useState`, it must add `"use client"` at the top.
- Sidebar and TopNav are already `"use client"`.
- Navigation: always use `next/link`'s `<Link>` (not `<a>`) for internal routes.
- Do not add new routes without confirming with the plan.

## 6. Icons

- Render with `<span className="material-symbols-outlined">{name}</span>`.
- To make an icon **filled**, add `style={{ fontVariationSettings: "'FILL' 1" }}`.
- Before using an icon name, verify it exists at https://fonts.google.com/icons (Material Symbols Outlined set).
- If an icon doesn't exist, pick the closest valid substitute — do not leave empty squares.

## 7. Don't break what works

- Read a file before editing it.
- Preserve existing prop shapes on components.
- Don't restructure the DOM beyond what your brief requires.
- Don't reformat files (no Prettier run-throughs on unchanged code).
- Don't delete unused imports from files you're not already editing.

## 8. Ownership & handoff

- Update your brief's **Status** section when starting and finishing.
- If you discover an issue outside your workstream, log it in the brief under **Handoff notes**, do **not** fix it yourself.
- If two workstreams collide on the same file, the blocking workstream (A) wins.

## 9. Verification before marking complete

For every workstream, at minimum:
- `npm run lint` must be clean on changed files.
- `npm run build` must succeed.
- `npm run dev` must boot with no console errors / no React hydration warnings.
- Manual visual check at 375 / 768 / 1024 / 1440 for any page you touched.
