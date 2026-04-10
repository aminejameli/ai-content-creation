"use client";

import Link from "next/link";
import { useSidebar } from "@/components/SidebarContext";

export default function TopNav() {
  const { toggle } = useSidebar();

  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 z-40 bg-surface/70 backdrop-blur-xl flex justify-between items-center h-16 px-4 lg:px-8">
      {/* Left cluster: hamburger + search + nav links */}
      <div className="flex items-center gap-3 md:gap-6 lg:gap-8 min-w-0">
        <button
          type="button"
          aria-label="Open navigation"
          onClick={toggle}
          className="lg:hidden w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        {/* Desktop search input */}
        <div className="relative group hidden md:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-sm">
            search
          </span>
          <input
            className="recessed-input w-48 lg:w-64 h-9 pl-10 pr-4 text-xs text-on-surface border-none rounded-full focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/50"
            placeholder="Search models or prompts..."
            type="text"
          />
        </div>

        {/* Mobile search icon */}
        <button
          type="button"
          aria-label="Search"
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined">search</span>
        </button>

        <nav className="hidden lg:flex items-center gap-6">
          <Link
            href="/studio"
            className="text-on-surface-variant hover:text-on-surface transition-colors text-sm font-medium"
          >
            Models
          </Link>
          <Link
            href="/credits"
            className="text-on-surface-variant hover:text-on-surface transition-colors text-sm font-medium"
          >
            API
          </Link>
          <Link
            href="/settings"
            className="text-on-surface-variant hover:text-on-surface transition-colors text-sm font-medium"
          >
            Docs
          </Link>
        </nav>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 flex-shrink-0">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-full">
          <span
            className="material-symbols-outlined text-primary text-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            toll
          </span>
          <span className="hidden sm:inline text-sm font-bold text-on-surface">$140.00</span>
        </div>
        <button
          type="button"
          className="hidden sm:inline-flex px-4 py-1.5 text-xs font-bold text-on-primary bg-primary rounded-full hover:bg-primary-container transition-colors active:opacity-80"
        >
          Upgrade
        </button>
        <div className="flex items-center gap-1 sm:gap-2 ml-0 sm:ml-2">
          <button
            type="button"
            aria-label="Notifications"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors text-on-surface-variant hover:text-on-surface relative"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-tertiary-container rounded-full ring-2 ring-surface" />
          </button>
          <Link
            href="/settings"
            aria-label="Account settings"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-xl">account_circle</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
