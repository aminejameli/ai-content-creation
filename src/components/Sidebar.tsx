"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/components/SidebarContext";

const navItems = [
  { href: "/dashboard", icon: "dashboard", label: "Dashboard" },
  { href: "/studio", icon: "auto_awesome", label: "AI Studio" },
  { href: "/gallery", icon: "photo_library", label: "Gallery" },
  { href: "/credits", icon: "account_balance_wallet", label: "Credits" },
  { href: "/settings", icon: "settings", label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-surface-dim/60 z-40 lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      <aside
        className={`h-screen w-64 fixed left-0 top-0 bg-surface-container-low shadow-[4px_0_24px_rgba(0,0,0,0.3)] z-50 flex flex-col p-6 space-y-8 transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg ai-pulse-gradient flex items-center justify-center">
            <span
              className="material-symbols-outlined text-on-primary text-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              deployed_code
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-on-surface tracking-tight font-headline">
              Obsidian AI
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70">
              Pro Plan
            </span>
          </div>
        </div>

        {/* New Project Button */}
        <Link
          href="/studio"
          onClick={() => setOpen(false)}
          className="w-full py-3 px-4 rounded-xl ai-pulse-gradient text-on-primary font-headline font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-[0_0_15px_rgba(99,102,241,0.2)]"
        >
          <span className="material-symbols-outlined text-sm">add_circle</span>
          New Project
        </Link>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 font-headline font-medium text-sm ${
                  isActive
                    ? "text-on-surface bg-surface-container shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="mt-auto pt-6 border-t border-outline-variant/10">
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden flex items-center justify-center">
              <span className="material-symbols-outlined text-on-surface-variant">person</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-on-surface truncate">Alex Rivera</p>
              <p className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">
                Pro Plan
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
