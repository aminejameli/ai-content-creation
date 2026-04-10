"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "@/components/ThemeContext";

const settingSections = [
  { id: "profile", icon: "person", label: "Profile" },
  { id: "preferences", icon: "tune", label: "Preferences" },
  { id: "security", icon: "shield", label: "Security" },
  { id: "notifications", icon: "notifications_active", label: "Notifications" },
  { id: "billing", icon: "payments", label: "Billing" },
];

const connectedAccounts = [
  {
    name: "Google",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0sUAgO1oyMZ9z8HFMEwBDUP4BRdO_U9HCAc6c_bPXd86teztXduJRsDdeD5DjalumE-BJl66-ZZqRtcgwEU5nVg6rFw6Q0H_IBEqUsGB-fWyEvkE5K4yA3PlOPDUkI_d00FDZAQ5CzrWE-lnn3oe0GBawJDlhNfh0xAgfaNb2lq859987KvTIu1u-JFHzcdZe8kmadwS0yiVzpat2qM9ky2pIdGi0wrSDLki4wlR-MnlP5P6YK0hi0qlyDk76ElU-RbACfTQpmLYw",
    connected: true,
  },
  {
    name: "Discord",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYkPbCJ0M0vsnYw91Hz_ogQLCw63nVexYMWz-2aMPAD4hvggnKUmaoVftc3EegdEsit9GKZCL9EuBbmYGywbCqI4xw7i1WQ8as_LfZj_jXAZwvTLWdWc40Tik-eTR5smjoPhqkatCwJRJEkgLCcLzxZHcKOcfluBP6xT_7cXpGKLSTp-ArOKymC28R8hdLo8W6C3TRDs57f7FMJPcIeXsZZ8FxSnUxPGRDxOOg9EvjgbpVO0ktdvrSn8ciB1vWtWRPCwE_B0o_4fe9",
  },
  {
    name: "Figma",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdKnpAzpYClindiGpamrMH2SshuZuZOeT2bulUnWlufF7yBF9EoPF193LVpokPwSOLn3Cic2IuQmW1pNqtFRrw09DMEVWLRFMJ26ZnokUAD7fDDyYy7YZUU2nH7SLGUwGwB_L0UJMH-WdUU3x3BEo-nruTBjF55W2eLgqf0ZondsSqRE-YMhl6jhut33-9l2pT9fkuPS1V8N5JtGw8wLOr4R8uGLgoKhsgEJJfHbnKJAQLLjaxeBsaZaqYzHXAhdFbeWDfQE8BSZcU",
  },
];

const alertSettings = [
  { label: "Generation Complete", enabled: false },
  { label: "Credit Balance Low", enabled: true },
  { label: "Security Alerts", enabled: true },
];

export default function SettingsPage() {
  const [section, setSection] = useState("profile");
  const { theme, toggleTheme } = useTheme();

  const renderSection = () => {
    switch (section) {
      case "profile":
        return (
          <section className="bg-surface-container-low rounded-[1.5rem] p-8 space-y-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-headline font-semibold text-on-surface">Account Profile</h2>
              <button className="text-sm font-label text-primary font-semibold hover:underline" type="button">
                Edit Avatar
              </button>
            </div>
            <div className="flex flex-col xl:flex-row items-start gap-8">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-surface-variant p-1">
                  <img
                    alt="Alex Rivera"
                    className="w-full h-full rounded-full object-cover"
                    decoding="async"
                    loading="lazy"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsNXs8w6g7jqIAVCy6qpNQba8Siu_nfuOmHYuyiZP2ADtWSzc-XPKhV58B0J6sSTqixmNeY9rMJB4Kcfmb0G1ZVD8Payasa89k6uPlLPiDVibeTlNoLxUWbdZHo2wj1O6mHYFnRI0Dw4kHROfDVeaOEQ8EmKR84pesre1fVCCVhhtK6Nwblwt4Qh2wjSvblcVv_6UHBsPMZa_MiFESknjIUhnDR70czdhZtHvgmb04c8PNQvXpDoBUpMK1-M9a8u4_NOv3NcoYxsRJ"
                  />
                </div>
                <div className="absolute inset-0 bg-surface/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <span className="material-symbols-outlined text-on-surface">upload</span>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="space-y-2">
                  <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Full Name</label>
                  <input className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary text-on-surface" type="text" defaultValue="Alex Rivera" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Email Address</label>
                  <input className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary text-on-surface" type="email" defaultValue="alex.rivera@obsidian.ai" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Bio</label>
                  <textarea
                    className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary text-on-surface h-24 resize-none"
                    defaultValue="Product Designer and AI Architect based in San Francisco. Exploring the limits of generative interfaces."
                  />
                </div>
              </div>
            </div>
          </section>
        );
      case "preferences":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-low rounded-[1.5rem] p-6 space-y-6">
              <h3 className="text-lg font-headline font-semibold text-on-surface">Appearance</h3>
              <div className="flex items-center justify-between p-4 bg-surface-container rounded-2xl">
                <div className="flex items-center space-x-3">
                  <span className="material-symbols-outlined text-on-surface-variant">
                    {theme === "light" ? "light_mode" : "dark_mode"}
                  </span>
                  <div>
                    <span className="text-sm font-medium">
                      {theme === "light" ? "White Mode" : "Dark Mode"}
                    </span>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Switch the full interface between bright and dark surfaces.
                    </p>
                  </div>
                </div>
                <button
                  aria-label="Toggle color mode"
                  className={`w-12 h-6 rounded-full relative p-1 transition-colors ${
                    theme === "light" ? "bg-secondary-container" : "bg-primary"
                  }`}
                  onClick={toggleTheme}
                  type="button"
                >
                  <div
                    className={`w-4 h-4 rounded-full transition-transform ${
                      theme === "light"
                        ? "bg-surface translate-x-0"
                        : "bg-on-primary-container translate-x-6"
                    }`}
                  />
                </button>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest px-1">Interface Scale</label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-primary" />
                  </div>
                  <span className="text-xs font-medium text-on-surface-variant">100%</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-[1.5rem] p-6 space-y-6">
              <h3 className="text-lg font-headline font-semibold text-on-surface">AI Model</h3>
              <div className="space-y-4">
                <div className="relative">
                  <select className="w-full bg-surface-container appearance-none border-none rounded-2xl px-4 py-3 text-sm focus:ring-1 focus:ring-primary text-on-surface cursor-pointer" defaultValue="Obsidian Titan-1 (Default)">
                    <option>Obsidian Titan-1 (Default)</option>
                    <option>GPT-4 Omni</option>
                    <option>Claude 3.5 Sonnet</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-on-surface-variant">Model Temperature</span>
                  <span className="text-xs font-mono text-primary">0.7</span>
                </div>
              </div>
            </div>
          </div>
        );
      case "security":
        return (
          <div className="space-y-8">
            <section className="bg-surface-container-low rounded-[1.5rem] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-headline font-semibold text-on-surface">Connected Accounts</h3>
                <span className="text-xs uppercase tracking-widest text-on-surface-variant">Access & Sign-In</span>
              </div>
              <div className="space-y-3">
                {connectedAccounts.map((account) => (
                  <div key={account.name} className="flex items-center justify-between p-3 bg-surface-container rounded-2xl">
                    <div className="flex items-center space-x-3">
                      <img alt={account.name} className="w-6 h-6 rounded-md" decoding="async" loading="lazy" src={account.image} />
                      <span className="text-sm">{account.name}</span>
                    </div>
                    {account.connected ? (
                      <span className="text-[10px] font-label px-2 py-1 bg-primary/10 text-primary rounded-full uppercase tracking-tighter">Connected</span>
                    ) : (
                      <button className="text-[10px] font-label px-2 py-1 bg-surface-container-highest text-on-surface-variant rounded-full uppercase tracking-tighter hover:text-on-surface" type="button">
                        Connect
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="border border-error/20 bg-error-container/5 rounded-[1.5rem] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-headline font-semibold text-error">Deactivate Account</h3>
                <p className="text-sm text-on-surface-variant mt-1">This will permanently delete all your projects and model training data.</p>
              </div>
              <button className="px-6 py-2.5 bg-error-container text-on-error-container rounded-xl font-semibold text-sm hover:brightness-95 transition-colors" type="button">
                Delete Account
              </button>
            </section>
          </div>
        );
      case "notifications":
        return (
          <section className="bg-surface-container-low rounded-[1.5rem] p-8 space-y-8">
            <div className="space-y-6">
              <h3 className="text-lg font-headline font-semibold text-on-surface">System Alerts</h3>
              <div className="space-y-4">
                {alertSettings.map((alert) => (
                  <div key={alert.label} className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">{alert.label}</span>
                    <div className={`w-10 h-5 rounded-full relative p-1 cursor-pointer ${alert.enabled ? "bg-primary" : "bg-surface-container"}`}>
                      <div className={`w-3 h-3 rounded-full ${alert.enabled ? "bg-on-primary-container ml-auto" : "bg-outline"}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      case "billing":
        return (
          <section className="bg-surface-container-low rounded-[1.5rem] p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-headline font-semibold text-on-surface">Billing Preferences</h3>
                <p className="text-sm text-on-surface-variant mt-1">Credit packs, invoices, and plan changes live in the billing workspace.</p>
              </div>
              <Link
                href="/credits"
                className="px-5 py-3 bg-primary-container text-on-primary-container rounded-xl font-semibold text-sm hover:bg-primary transition-colors"
              >
                Open Credits &amp; Billing
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-5 rounded-2xl bg-surface-container">
                <p className="text-xs uppercase tracking-widest text-on-surface-variant mb-2">Current Plan</p>
                <p className="text-lg font-semibold text-on-surface">Obsidian Pro</p>
                <p className="text-sm text-on-surface-variant mt-1">Renews monthly with priority GPU access.</p>
              </div>
              <div className="p-5 rounded-2xl bg-surface-container">
                <p className="text-xs uppercase tracking-widest text-on-surface-variant mb-2">Invoice Delivery</p>
                <p className="text-lg font-semibold text-on-surface">alex.rivera@obsidian.ai</p>
                <p className="text-sm text-on-surface-variant mt-1">Invoices and receipts are sent automatically after each charge.</p>
              </div>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="px-8 pt-8 pb-28 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-headline font-bold text-on-surface tracking-tight mb-2">Settings</h1>
          <p className="text-on-surface-variant font-body">Manage your account configurations and AI model preferences.</p>
        </header>

        <div className="grid grid-cols-12 gap-10">
          <nav className="col-span-12 lg:col-span-3 space-y-1">
            {settingSections.map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all ${
                  item.id === section
                    ? "bg-surface-container text-on-surface font-medium"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
                onClick={() => setSection(item.id)}
                type="button"
              >
                <span className={`material-symbols-outlined ${item.id === section ? "text-primary" : ""}`}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="col-span-12 lg:col-span-9 space-y-8">{renderSection()}</div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 flex space-x-4 z-50">
        <button className="px-8 py-4 bg-surface-container-highest border border-outline-variant/10 rounded-2xl text-on-surface font-semibold shadow-2xl hover:bg-surface-bright transition-all active:scale-95" type="button">
          Discard Changes
        </button>
        <button className="px-10 py-4 ai-pulse-gradient rounded-2xl text-on-primary-container font-bold shadow-[0_8px_30px_rgba(160,120,255,0.3)] hover:brightness-110 transition-all active:scale-95" type="button">
          Save Preferences
        </button>
      </div>
    </div>
  );
}
