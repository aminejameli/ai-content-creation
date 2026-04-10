# Workstream A — Responsive Shell

**Status:** code landed, needs verification
**Blocks:** B, E (and visually, everything under `/(app)`)
**Parallel with:** C, D1–D3

## Goal

Make the app shell (Sidebar + TopNav + AppLayout) work cleanly on mobile, tablet, and desktop. Desktop behavior (≥1024px / `lg:`) must remain visually identical to the current build. Below `lg:`, the sidebar becomes a slide-over drawer triggered by a hamburger button in the TopNav.

## Files to touch

- `src/app/(app)/layout.tsx`
- `src/components/Sidebar.tsx`
- `src/components/TopNav.tsx`
- **NEW** `src/components/SidebarContext.tsx`

## Files to NOT touch

- Any page under `src/app/(app)/*/page.tsx` (that's Workstream D's territory).
- `src/app/globals.css` — no new CSS needed.
- `src/app/page.tsx`, `src/app/auth/page.tsx` — landing/auth don't use the app shell.

## Requirements

### 1. `src/components/SidebarContext.tsx` (new, client component)

```tsx
"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type SidebarContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <SidebarContext.Provider value={{ open, setOpen, toggle: () => setOpen(!open) }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}
```

### 2. `src/app/(app)/layout.tsx`

Wrap children with `SidebarProvider`. Change `ml-64 pt-16` → `lg:pl-64 pt-16`.

```tsx
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import { SidebarProvider } from "@/components/SidebarContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-surface">
        <Sidebar />
        <TopNav />
        <main className="lg:pl-64 pt-16">{children}</main>
      </div>
    </SidebarProvider>
  );
}
```

### 3. `src/components/Sidebar.tsx`

- Consume `useSidebar()` for `open` state.
- Root `<aside>` classes:
  `h-screen w-64 fixed left-0 top-0 bg-surface-container-low shadow-[4px_0_24px_rgba(0,0,0,0.3)] z-50 flex flex-col p-6 space-y-8 transition-transform duration-300 -translate-x-full lg:translate-x-0 ${open ? "translate-x-0" : ""}`
- Add a **backdrop** sibling (rendered only when `open` on `<lg`):
  `<div className={\`fixed inset-0 bg-black/60 z-40 lg:hidden \${open ? "opacity-100" : "opacity-0 pointer-events-none"} transition-opacity\`} onClick={() => setOpen(false)} />`
- Nav item clicks should `setOpen(false)` so the drawer closes after navigation.

### 4. `src/components/TopNav.tsx`

- Consume `useSidebar()` for `toggle`.
- Root `<header>` classes: replace `w-[calc(100%-16rem)]` with `left-0 lg:left-64 right-0`.
- Add a hamburger button at the **very start** of the left cluster, visible `lg:hidden`:
  ```tsx
  <button
    type="button"
    aria-label="Open navigation"
    onClick={toggle}
    className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface"
  >
    <span className="material-symbols-outlined">menu</span>
  </button>
  ```
- Hide the search input on `<md`, show a search icon button instead:
  - Wrap the current search input in a `hidden md:block` container.
  - Add a `md:hidden` icon-only button with `<span className="material-symbols-outlined">search</span>`.
- The Models/API/Docs `<nav>` is already `hidden lg:flex` — keep.
- Reduce right-side padding on mobile: `px-4 lg:px-8`.
- Credit pill: on `<sm`, hide the dollar text, keep only the icon. Use `<span className="hidden sm:inline">$140.00</span>`.
- Upgrade button: `hidden sm:inline-flex`.

## Acceptance criteria

- [ ] At 375px: sidebar hidden by default, hamburger in topnav opens it as a drawer with backdrop.
- [ ] At 1024px: sidebar visible, hamburger hidden, layout looks identical to the current desktop build.
- [ ] At 1440px: no visual regression vs. main.
- [ ] Clicking a sidebar nav item on mobile closes the drawer.
- [ ] No horizontal scroll on any page at 375px (TopNav is the usual culprit).
- [ ] `npm run lint` clean; `npm run build` succeeds.
- [ ] No React hydration warnings in the browser console.

## Handoff notes

Leave anything discovered that isn't shell-related here so the next agent can pick it up. Examples: page bugs, icon issues, dead links.

- Recovery check on 2026-04-10 found the full shell implementation already in source:
  - `src/components/SidebarContext.tsx` exists and is wired.
  - `src/app/(app)/layout.tsx` already uses `SidebarProvider` and `lg:pl-64 pt-16`.
  - `src/components/Sidebar.tsx` already renders a mobile backdrop/drawer and closes on nav click.
  - `src/components/TopNav.tsx` already has mobile hamburger/search behavior and responsive right-side controls.
- Remaining non-shell placeholder links still exist in `TopNav.tsx` (`href="#"` for Models/API/Docs). That is outside the strict shell scope.

## Status log

- 2026-04-10 — recovered from repo state: implementation present in source; pending lint/build/manual verification only.
