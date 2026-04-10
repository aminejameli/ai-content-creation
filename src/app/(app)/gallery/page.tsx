"use client";

import Link from "next/link";
import { useState } from "react";

const featuredItem = {
  title: "Obsidian Monolith Concept",
  credits: "120 Credits",
  date: "Oct 24, 2023",
  renderTime: "14s rendering",
  model: "GPT-4V OPTIMIZED",
  tier: "ELITE TIER",
  prompt:
    '"Hyper-realistic architectural render of a black obsidian skyscraper in a foggy neon cyberpunk city, cinematic lighting, 8k resolution..."',
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDfcHtOxX5ZaeDuonjDPgZJ3jlulxdYgsGaagRg5JwC4aR2QDXBXCGKrsfNOWoNLSvHd-JVnAIjdzynLjEC61wh3UPn03rIkW4MbSRkFtWZgohshxD8ZdUGfqWvwsCAG4CG32sfO_HXjhGGiA6paSsddxFGviVUa3VX4uXY5yu7KShIMQj5FHSCzMX85nlPv9bcfOBmQWA7KjXDE2s3GGYn4dFM5ZT1cMRg0KRHRpt0IoN3GbZZ3fYhCZD0yFuikb84cgdKapO23eh0",
};

const galleryItems = [
  {
    title: "Soft Waves Abstract",
    model: "STABLE-X",
    credits: "12 Credits",
    date: "Oct 22, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZD0_gEBBBDHRO5OfBeWC351lVq3vO0RSY_ZvCAKXp_4-KoJPXP0G4n3Q3Ij0ASSdORGmvoSZL69bWbPkjDOlLTo9_iOmNWPQYDsl92KYTzLhQFbmWZU2X1Hgi0ZEM8hd-DUMa9SWYMGwteqf8Aol-LtXWz5GNYzPlKB6X0uPDmBj2hQ6uhNVpKyFJw70aWVTSOHAh2bcuA30TqdTi8fXnNnZou1H2MyYGv3luj22Jc5khjKg4TRy8wUb9fjeOBP55KEzgi3yIG9sX",
  },
  {
    title: "Liquid Alchemy",
    model: "DALL-E 3",
    credits: "45 Credits",
    date: "Oct 21, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD1lYn0EQyd0zJdbddO4U7mbUb0pycbxieV9D3ZehnlNXk4WVSzBWcJrdy8dnOMISKS52QZly3YRqB6wOcn5WJhyOFfA9or-3cFKm6gm982sps0fLOpAjcwL28Iq81P3SOb9Lo4aqP5_TGCz4ID73f5-9nGhpiy-XBPKBHfKWP_ROyLGDu9BvQpj0lHDDWxpmxYFv6vjzo_UO7bmePqbMCaX14h8WaCMXsH8sLDVRH6FnL16E2OQDoxORRuJ_ZrbE1qi1ALpgb711vb",
  },
  {
    title: "Global Pulse Map",
    model: "OBSIDIAN-PRO",
    credits: "80 Credits",
    date: "Oct 20, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDz2SQMrDan9ihOFSz7PBqH_RJH9Rehpm0upeDmxPPgtGrnp7K9J8TrSNLvgbRsgphJjmBRdTBVM9huFj0IVU2y7IAwu5rHGGCJl0Pn92Fb3T-XUbqdaAPxwgXxwAxCMPPj5YTXwBb4SiGDR7ZgT8FvQekNZhj10qBKIpznNpnQ47A5Ifhlk-Cff3Xf8GVTuh2PD5t8LwwYD7shGpC6hBEDc-EfTMck5xYEePAPNqB1WzrEqyzw_rdzPzNyjrb41GN_BGWxAzyEE5hO",
  },
  {
    title: "Topo Mesh V1",
    model: "TEXT-TO-SVG",
    credits: "5 Credits",
    date: "Oct 19, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBwH7zJjhnPoNk1JQXC1qH9aZJtlk6cxKUT7FnG3gukkWHob8I0VbbiUyheNqx35chz0EYNIklvz51hExEUdIsYAMlCAgzPVhEKGtAFSLKQLcjPL9uNP6-82-ukszZk_7iBwLHHl-tYpfaJ324DSqOrG0lxUQVW7uFJUHpn-pi5unSKuff9EuiTZ_Obj0H_Jsdivr_Dq87nQMQtDhE3wvtbdTSheN7-tBD-O-D9k8gXkA-YEJVqIv9Us33XBPHmQB5qv1xkBNqHw9xk",
  },
  {
    title: "Sunset Haze Study",
    model: "CANVAS-GEN",
    credits: "20 Credits",
    date: "Oct 18, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyfkios2RwvI77V6-ntBvmKjFrs9I7aD3Hi3cAVJ4TcfXevk78ur0my8QT2Lz6Z2DEnIAx3gl9A-z0UJvoirYAOIpA1g1U3MEzPp9XZr2Qfd-UOIQ8pHekyKG4osCRLpvBcOWLMxp7xQM1KAKqhxyKrTsM_BsB7J6JLkL7oYMPBx6BFfk3ID2emBSt1De1f6GCK9L2Z8svLPz-0aXc-EvUGmRATylZB-Aqs44lor0PB9Q-0dVp4rd4L3bVHO_xMyFCqYJ3cVl2pcIj",
  },
  {
    title: "Prismatic Geometry",
    model: "ELITE-V2",
    credits: "150 Credits",
    date: "Oct 17, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7mgiHF9Kckw-1g6GVc9kshG9N4rLzW0wygvA3y1zbtj-WXATfbUNU7VZeq9-fO_FupzLIi_oS08hHituUyP-kGce2RKRx4BnlmXkFrKX00k7Te8NWlZQ3vk0yQNqmYvNiYCRm8BxI4-jTiMtaFkODYiyegMdo-FCCmtUtewwOEiX__BJiPCrpo2NVWER9p8HV8LmsaPwHekb6N3wc0YG1CTJw9IJfZKM6FPA6j5jaes9z-pvMrYfsT8WnzRoueF48kBioq100q-2q",
  },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<"images" | "text" | "favorites">("images");

  return (
    <div className="px-8 pt-8 pb-12 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface mb-2">Your Gallery</h1>
          <p className="text-on-surface-variant max-w-lg">
            Explore your historical generations, refined artifacts, and experimental prototypes across all Obsidian models.
          </p>
        </div>
        <div className="flex items-center p-1 bg-surface-container-low rounded-xl">
          <button
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "images"
                ? "bg-surface-container-highest text-on-surface shadow-sm"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            onClick={() => setFilter("images")}
            type="button"
          >
            Images
          </button>
          <button
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "text"
                ? "bg-surface-container-highest text-on-surface shadow-sm"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            onClick={() => setFilter("text")}
            type="button"
          >
            Text
          </button>
          <button
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              filter === "favorites"
                ? "bg-surface-container-highest text-on-surface shadow-sm"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            onClick={() => setFilter("favorites")}
            type="button"
          >
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              favorite
            </span>
            Favorites
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <Link
          href="/result"
          className="group relative bg-surface-container rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 col-span-1 sm:col-span-2 lg:col-span-2"
        >
          <div className="aspect-[16/9] relative overflow-hidden">
            <img
              alt={featuredItem.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              decoding="async"
              loading="lazy"
              src={featuredItem.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent opacity-60" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1 bg-surface-container-highest/80 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest uppercase border border-outline-variant/20">
                {featuredItem.model}
              </span>
              <span className="px-3 py-1 bg-tertiary-container/30 backdrop-blur-md text-tertiary rounded-full text-[10px] font-bold tracking-widest uppercase border border-tertiary/20">
                {featuredItem.tier}
              </span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-surface-dim/40 backdrop-blur-[2px]">
              {["auto_fix_high", "download", "history", "share"].map((icon) => (
                <button key={icon} className="p-3 bg-surface-bright text-on-surface rounded-full hover:scale-110 transition-transform shadow-xl" type="button">
                  <span className="material-symbols-outlined">{icon}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-headline font-bold text-lg">{featuredItem.title}</h2>
              <span className="text-primary font-mono text-sm font-bold">{featuredItem.credits}</span>
            </div>
            <p className="text-on-surface-variant text-sm line-clamp-2 mb-4 italic">{featuredItem.prompt}</p>
            <div className="flex items-center justify-between text-xs text-outline font-medium">
              <span>{featuredItem.date}</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">timer</span>
                {featuredItem.renderTime}
              </span>
            </div>
          </div>
        </Link>

        {galleryItems.map((item) => (
          <Link
            key={item.title}
            href="/result"
            className="group relative bg-surface-container rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2"
          >
            <div className="aspect-square relative overflow-hidden">
              <img
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                decoding="async"
                loading="lazy"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all flex justify-between gap-2">
                <button className="flex-1 py-2 bg-surface-bright rounded-lg text-xs font-bold uppercase tracking-tighter" type="button">
                  Remix
                </button>
                <button className="p-2 bg-surface-bright rounded-lg" type="button">
                  <span className="material-symbols-outlined text-sm">more_vert</span>
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold text-primary-container tracking-widest uppercase">{item.model}</span>
                <span className="text-xs text-outline font-bold">{item.credits}</span>
              </div>
              <h3 className="font-headline font-semibold text-sm truncate">{item.title}</h3>
              <p className="text-[10px] text-outline mt-2 uppercase tracking-widest">{item.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
