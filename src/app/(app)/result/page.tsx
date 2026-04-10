"use client";

import { useState } from "react";

const relatedVariations = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBJMA9XxXDRKNrhNkj7MtXeuBv_jH2HbSQBq-AKsjb8qdUQfsFhP9ZuqZZEQUHIIorwxeNn1jakM3xYDSIrJq6CO52xQbxf18C32KB8pi5pehXEQOK3xoEisDSeinZwRr1BFhPW1MsembPIqZAhNpsEvDMgRzRPYymlKPAzXv5ORPr0YGxWLoyeOKgnNSd8sZmsXK25c6dPSTdgheqdV0-XX9wj_pcqkGuhoxg9y_RCqAyLZhkGyqGTDtWl8hriq07kiUpvXQXtww8K",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAnJQY0j8jED0EkPMduxgq-oNpsF9aAtmcE5hzcPNtA24LHw0xMXzveLS3PHTIkQ2mqVlpwBdY8eOBQ9fjwe2X1EiIfOy-XmNypR5LUS7Ir8d58nJdRFqzKvDashd8VNQ6WJwcKJDZaKUjWkVAD47Eh_wm5FmzfQXmcE1MDi-2L4KknmehgB85QMQa8GrPcujtY8zB3UnYrPpm1_sEnsuiCV9CJoq1bi34X19FQKmrUd-xtdw3pl_2WWs1cq1Hi6eTwUM-oYnfjIvtp",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCMX2nhwhr36N3t2VaygOLMhJOMe_fLR7Py_TgL2_9puDNooDyrVz69zlKlEaJBxh-8CCDKQQHc3W-DgySvOv5X571qZy-qrznsTPgOgAIPPvAPMjlVZQhffThKaNDkfH6nG6xgMhKPt2jdy3205inpwz2DCIF-oNYp2xkxh5aX5KJXfA1HVeiu9fbXa8oqsPT188CypAsWjRKbv1m56QLDDvo8rCM4Pjrk-tqtobzBXGnQQ1nqzALBbRV2HfwT32Kn_E7TDwM4JWNj",
];

export default function ResultPage() {
  const [downloadOpen, setDownloadOpen] = useState(false);

  return (
    <div className="px-8 pt-8 pb-12 min-h-screen">
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 flex flex-col space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-headline font-bold text-on-surface">Architectural Monolith #42</h1>
              <p className="text-sm text-on-surface-variant mt-1">Generated 2 hours ago • Project: Surrealism Exploration</p>
            </div>
            <div className="flex items-center space-x-3">
              {["share", "favorite"].map((icon) => (
                <button key={icon} className="p-2.5 bg-surface-container-low rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all" type="button">
                  <span className="material-symbols-outlined">{icon}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative group aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-low shadow-2xl ai-pulse-glow">
            <img
              alt="Architectural Monolith"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtwxgiE_bCxnIfImzD5fD5fxXRy0j51Se0TKpBZRUh4vad0CyAWCYgcORr4oiay9ubs_Np6MNI-G6IPeq_nrFK4iafktvbPW9wMBI98y3h8K8f0CC5JBRdUNFa6UAfhojPEsgVSNugxIH5-xyLC0ALFch0VwNiojWLFfOnFJYsWrimgGhLOn2fJ3BmK1CB4dSSZwivHQ7v3Qmj8SSoVF_N2cnllRHzq4zN95MhLzjWlaIFu8XmKupL0mkaMwhJQbfBgUMzNLY6C5Ce"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
              <div className="flex items-center space-x-2 text-xs font-label uppercase tracking-widest text-on-surface/80 bg-surface-dim/40 backdrop-blur-md px-4 py-2 rounded-full">
                <span className="material-symbols-outlined text-[14px]">zoom_in</span>
                <span>Click to expand high-fidelity view</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-label uppercase tracking-[0.2em] text-on-surface-variant">Related Variations</h2>
            <div className="grid grid-cols-4 gap-4">
              {relatedVariations.map((image, index) => (
                <div key={image} className="aspect-square rounded-xl overflow-hidden bg-surface-container-low hover:ring-2 hover:ring-primary/50 transition-all cursor-pointer">
                  <img alt={`Variation ${index + 1}`} className="w-full h-full object-cover" decoding="async" loading="lazy" src={image} />
                </div>
              ))}
              <div className="aspect-square rounded-xl overflow-hidden bg-surface-container-low flex items-center justify-center border border-outline-variant/20 hover:bg-surface-container transition-all cursor-pointer">
                <div className="text-center">
                  <span className="material-symbols-outlined text-on-surface-variant">add</span>
                  <p className="text-[10px] font-label text-on-surface-variant mt-1">Generate More</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-surface-container rounded-2xl p-6 shadow-xl space-y-4">
            <div className="relative">
              <button
                className="w-full flex items-center justify-between obsidian-gradient text-on-primary-container font-bold py-4 px-6 rounded-xl hover:opacity-90 transition-all"
                onClick={() => setDownloadOpen((open) => !open)}
                type="button"
              >
                <div className="flex items-center space-x-3">
                  <span className="material-symbols-outlined">download</span>
                  <span>Download Result</span>
                </div>
                <span className="material-symbols-outlined">{downloadOpen ? "expand_less" : "expand_more"}</span>
              </button>
              {downloadOpen ? (
                <div className="absolute left-0 right-0 top-full mt-2 bg-surface-container-high rounded-xl border border-outline-variant/10 shadow-2xl overflow-hidden z-10">
                  {["PNG", "JPG", "WebP"].map((format) => (
                    <button
                      key={format}
                      className="w-full px-4 py-3 flex items-center justify-between text-sm text-on-surface hover:bg-surface-bright transition-colors"
                      type="button"
                    >
                      <span>{format}</span>
                      <span className="text-on-surface-variant">Ready</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center space-x-2 py-3 bg-surface-container-high rounded-xl text-on-surface hover:bg-surface-bright transition-all" type="button">
                <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                  auto_fix_high
                </span>
                <span className="text-sm font-medium">Remix Output</span>
              </button>
              <button className="flex items-center justify-center space-x-2 py-3 bg-surface-container-high rounded-xl text-on-surface hover:bg-surface-bright transition-all" type="button">
                <span className="material-symbols-outlined text-sm">collections_bookmark</span>
                <span className="text-sm font-medium">Collection</span>
              </button>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-2xl p-6 space-y-6 border border-outline-variant/5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-label uppercase tracking-widest text-on-surface">Configuration</h3>
                <span className="px-2 py-0.5 bg-tertiary-container/20 text-tertiary text-[10px] rounded flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] animate-pulse">bolt</span>
                  High Fidelity
                </span>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-on-surface-variant">Model</span>
                  <span className="text-sm font-semibold text-on-surface">Obsidian-v4.2-Pro</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-on-surface-variant">Seed</span>
                  <span className="text-sm font-body font-mono text-on-surface">839201485</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-on-surface-variant">Cost</span>
                  <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      toll
                    </span>
                    <span className="text-sm font-semibold text-on-surface">12 Credits</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-on-surface-variant">Dimensions</span>
                  <span className="text-sm font-semibold text-on-surface">4096 × 3072 px</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-outline-variant/10">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-label uppercase tracking-widest text-on-surface">Prompt</h3>
                <button className="text-[10px] text-primary hover:underline" type="button">
                  Edit Prompt
                </button>
              </div>
              <div className="p-4 bg-surface-container-lowest rounded-xl text-sm text-on-surface-variant leading-relaxed italic">
                &quot;A cinematic monolith of black obsidian rising from a mirror-like lake at midnight, ethereal purple nebulae reflected in the water, hyper-detailed textures, unreal engine 5 render, volumetric lighting, 8k resolution&quot;
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-outline-variant/10">
              <h3 className="text-sm font-label uppercase tracking-widest text-on-surface">Negative Prompt</h3>
              <div className="p-3 bg-surface-container-lowest rounded-xl text-xs text-on-surface-variant/60">
                people, text, signature, low-res, blurry, distorted, trees, daylight
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low/50 rounded-2xl p-6 border border-outline-variant/5">
            <h3 className="text-sm font-label uppercase tracking-widest text-on-surface mb-4">Export Log</h3>
            <div className="space-y-3">
              {[
                ["PNG (Lossless)", "20m ago"],
                ["SVG (Paths)", "1h ago"],
              ].map(([label, time]) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]">file_download</span>
                    <span>{label}</span>
                  </div>
                  <span className="text-on-surface-variant/50">{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-2 px-4 py-2 bg-surface-container-highest/60 backdrop-blur-2xl rounded-full border border-primary/20 shadow-2xl z-50">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-[11px] font-label uppercase tracking-wider text-on-surface">AI Model Sync: Online</span>
      </div>
    </div>
  );
}
