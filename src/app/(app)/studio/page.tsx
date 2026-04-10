"use client";

import { useState } from "react";

export default function StudioPage() {
  const [preset, setPreset] = useState("Cinematic");
  const [tier, setTier] = useState<"basic" | "pro">("pro");

  const stylePresets = [
    "Photorealistic",
    "Cinematic",
    "Cyberpunk",
    "Minimalist",
  ];

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-4rem)] lg:overflow-hidden">
      {/* Left Panel: Controls */}
      <section className="w-full lg:w-80 lg:h-full lg:flex-shrink-0 border-b lg:border-b-0 lg:border-r border-outline-variant/5 bg-surface-container-low p-4 md:p-6 flex flex-col gap-6 lg:overflow-y-auto no-scrollbar">
        <div>
          <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-3">
            Generation Prompt
          </label>
          <textarea
            className="w-full h-32 recessed-input rounded-xl p-4 text-sm text-on-surface border-none focus:ring-1 focus:ring-primary/40 resize-none"
            placeholder="Describe your vision in detail..."
          />
          <div className="mt-3 flex items-center justify-between">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 hover:shadow-[0_0_12px_rgba(192,193,255,0.2)] transition-all duration-300 group">
              <span className="material-symbols-outlined text-[18px] group-hover:rotate-12 transition-transform">
                auto_fix_high
              </span>
              <span className="text-[11px] font-bold tracking-tight">Improve Prompt</span>
            </button>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-surface-container border border-outline-variant/10">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold text-on-surface-variant">2 Credits</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-3">
            Base Image (Optional)
          </label>
          <div className="w-full aspect-video recessed-input rounded-xl border border-dashed border-outline-variant/30 flex flex-col items-center justify-center group cursor-pointer hover:border-primary/50 transition-colors">
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-3xl">
              cloud_upload
            </span>
            <span className="text-[11px] text-on-surface-variant mt-2">Drop image or click to upload</span>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-3">
            Model Tier
          </label>
          <div className="space-y-2">
            <button
              className={`w-full flex items-center justify-between p-3 rounded-xl cursor-pointer hover:bg-surface-variant transition-colors group text-left ${
                tier === "basic"
                  ? "bg-surface-container border border-primary/30"
                  : "bg-surface-container border border-outline-variant/10"
              }`}
              onClick={() => setTier("basic")}
              type="button"
            >
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined group-hover:text-primary ${tier === "basic" ? "text-primary" : "text-outline"}`}>bolt</span>
                <div>
                  <p className="text-xs font-bold">Obsidian Basic</p>
                  <p className="text-[10px] text-on-surface-variant">Fast, daily tasks</p>
                </div>
              </div>
              <span className={`text-[10px] font-bold ${tier === "basic" ? "text-primary" : "text-on-surface-variant"}`}>1 Credit</span>
            </button>
            <button
              className={`w-full flex items-center justify-between p-3 rounded-xl cursor-pointer hover:bg-surface-variant transition-colors group text-left ${
                tier === "pro"
                  ? "bg-surface-container border border-primary/40"
                  : "bg-surface-container border border-outline-variant/10"
              }`}
              onClick={() => setTier("pro")}
              type="button"
            >
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${tier === "pro" ? "text-primary" : "text-outline group-hover:text-primary"}`}>auto_fix_high</span>
                <div>
                  <p className="text-xs font-bold">Obsidian Pro</p>
                  <p className="text-[10px] text-on-surface-variant">High-fidelity 4K</p>
                </div>
              </div>
              <span className={`text-[10px] font-bold ${tier === "pro" ? "text-primary" : "text-on-surface-variant"}`}>5 Credits</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-3">
            Style Presets
          </label>
          <div className="grid grid-cols-2 gap-2">
            {stylePresets.map((style) => {
              const active = preset === style;
              return (
                <button
                  key={style}
                  className={`p-2 rounded-lg text-center cursor-pointer transition-colors ${
                    active
                      ? "bg-primary-container/20 border border-primary/30"
                      : "bg-surface-container border border-outline-variant/10 hover:bg-surface-variant"
                  }`}
                  onClick={() => setPreset(style)}
                  type="button"
                >
                  <span className={`text-[11px] font-medium ${active ? "text-primary" : ""}`}>
                    {style}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button className="w-full mt-auto py-4 rounded-xl ai-pulse-gradient text-on-primary font-headline font-bold text-base flex items-center justify-center gap-3 shadow-[0_8px_30px_rgba(160,120,255,0.3)] hover:scale-[1.02] transition-transform" type="button">
          <span className="material-symbols-outlined">rocket_launch</span>
          Generate Image
        </button>
      </section>

      {/* Center Panel: Workspace */}
      <section className="flex-1 bg-surface-dim p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[60vh] lg:min-h-0">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-tertiary/20 blur-[120px]" />
        </div>

        <div className="w-full max-w-4xl aspect-[16/10] bg-surface-container-low rounded-2xl shadow-2xl relative group overflow-hidden border border-outline-variant/10">
          <div className="w-full h-full bg-gradient-to-br from-primary/5 via-tertiary/5 to-surface-container-low flex items-center justify-center">
            <div className="text-center space-y-4">
              <span className="material-symbols-outlined text-on-surface-variant/20 text-8xl">image</span>
              <p className="text-sm text-on-surface-variant/40">Your generated image will appear here</p>
            </div>
          </div>
          {/* Controls Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 glass-panel rounded-full border border-outline-variant/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">zoom_in</span>
              <span className="text-xs font-bold">Zoom</span>
            </button>
            <div className="w-px h-4 bg-outline-variant/20" />
            <button className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">aspect_ratio</span>
              <span className="text-xs font-bold">16:10</span>
            </button>
            <div className="w-px h-4 bg-outline-variant/20" />
            <button className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">info</span>
              <span className="text-xs font-bold">Metadata</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-8 w-full max-w-4xl">
          <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden">
            <div className="w-[75%] h-full ai-pulse-gradient rounded-full" />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-primary tracking-widest uppercase">Analyzing Composition</span>
            <span className="text-xs font-bold text-on-surface-variant">75%</span>
          </div>
        </div>
      </section>

      {/* Right Panel: Refinement */}
      <section className="w-full lg:w-80 lg:h-full lg:flex-shrink-0 border-t lg:border-t-0 lg:border-l border-outline-variant/5 bg-surface-container-low p-4 md:p-6 flex flex-col gap-6 lg:overflow-y-auto no-scrollbar">
        <div>
          <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-3">Variations</label>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`aspect-square bg-surface-container rounded-xl overflow-hidden cursor-pointer flex items-center justify-center ${
                  i === 1 ? "border-2 border-primary/40 relative" : "border border-outline-variant/10 hover:border-primary/20"
                } transition-colors`}
              >
                <span className="material-symbols-outlined text-on-surface-variant/30 text-2xl">image</span>
                {i === 1 && <div className="absolute inset-0 bg-primary/10" />}
              </div>
            ))}
            <div className="aspect-square bg-surface-container rounded-xl flex items-center justify-center cursor-pointer hover:bg-surface-variant transition-colors border border-outline-variant/10">
              <span className="material-symbols-outlined text-outline text-3xl">add</span>
            </div>
          </div>
        </div>

        <button className="w-full py-3 rounded-xl bg-surface-container-highest border border-outline-variant/20 text-on-surface font-bold text-sm flex items-center justify-center gap-2 hover:bg-surface-bright transition-colors">
          <span className="material-symbols-outlined text-sm">refresh</span>
          Regenerate Variations
        </button>

        <div className="h-px bg-outline-variant/10" />

        <div>
          <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-3">Refine Prompt</label>
          <div className="relative">
            <input
              className="w-full recessed-input rounded-xl h-10 px-4 text-xs text-on-surface border-none focus:ring-1 focus:ring-primary/40"
              type="text"
              placeholder="Add more neon violet glow..."
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-primary/20 text-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                send
              </span>
            </button>
          </div>
        </div>

        <div className="mt-6 lg:mt-auto space-y-3">
          <button className="w-full py-4 rounded-xl ai-pulse-gradient text-on-primary font-headline font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
            <span className="material-symbols-outlined">verified</span>
            Approve &amp; Deduct Credits
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button className="py-2.5 rounded-xl border border-outline-variant/20 text-on-surface-variant font-bold text-xs flex items-center justify-center gap-2 hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-sm">download</span>
              Download
            </button>
            <button className="py-2.5 rounded-xl border border-outline-variant/20 text-on-surface-variant font-bold text-xs flex items-center justify-center gap-2 hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-sm">share</span>
              Share
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
