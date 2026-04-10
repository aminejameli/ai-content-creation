import Link from "next/link";

export default function DashboardPage() {
  const quickActions = [
    {
      icon: "add_box",
      title: "Start Project",
      desc: "Initialize new canvas",
      href: "/studio",
      iconClass: "bg-primary/10 text-primary",
    },
    {
      icon: "account_tree",
      title: "Browse Models",
      desc: "Explore neural catalog",
      href: "/studio",
      iconClass: "bg-tertiary/10 text-tertiary",
    },
    {
      icon: "explore",
      title: "Explore Gallery",
      desc: "View community assets",
      href: "/gallery",
      iconClass: "bg-secondary/10 text-secondary",
    },
  ];

  const efficiencyStats = [
    { label: "Image Generation", pct: 74, barClass: "bg-primary" },
    { label: "NLP Analysis", pct: 92, barClass: "bg-tertiary-container" },
    { label: "Video Frames", pct: 31, barClass: "bg-secondary-container" },
  ];

  return (
    <div className="px-8 pt-8 pb-12 min-h-screen">
      {/* Welcome Header */}
      <section className="mb-10">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-headline text-4xl font-bold text-on-surface mb-2 tracking-tight">
              Good morning, Alex
            </h1>
            <p className="text-on-surface-variant font-body">
              Your AI fleet is running at 98% efficiency. 4 new generations completed since you left.
            </p>
          </div>
          <div className="flex space-x-3">
            <div className="flex items-center space-x-2 bg-surface-container-high px-4 py-2 rounded-xl">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">
                System Optimal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Bento Grid */}
      <div className="grid grid-cols-12 gap-6 mb-10">
        {/* Credits Card */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container rounded-xl p-6 relative overflow-hidden group">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-on-surface-variant text-sm font-medium mb-1">Available Credits</p>
              <h2 className="text-3xl font-bold text-on-surface font-headline">1,248 CR</h2>
            </div>
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                trending_up
              </span>
            </div>
          </div>
          <div className="h-16 flex items-end space-x-1.5">
            {[32, 48, 40, 56, 44, 64].map((h, i) => (
              <div
                key={i}
                className={`w-full rounded-sm ${i === 5 ? "bg-primary shadow-[0_0_10px_rgba(192,193,255,0.4)]" : `bg-primary/${20 + i * 10}`}`}
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <p className="mt-4 text-xs text-on-surface-variant flex items-center space-x-1">
            <span className="text-primary font-semibold">+12.5%</span>
            <span>since last month</span>
          </p>
        </div>

        {/* Upgrade Feature Card */}
        <div className="col-span-12 lg:col-span-5 obsidian-gradient rounded-xl p-6 relative overflow-hidden group shadow-[0_20px_50px_rgba(128,131,255,0.2)]">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-on-primary mb-2 font-headline">
                Unleash Obsidian v4
              </h3>
              <p className="text-on-primary/80 text-sm max-w-[240px]">
                Get priority GPU access and 50GB encrypted cloud storage for your models.
              </p>
            </div>
            <button className="w-fit bg-surface-bright text-primary-container font-bold px-6 py-2.5 rounded-lg text-sm transition-transform group-hover:scale-105 mt-4">
              Upgrade to Pro
            </button>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-on-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          <span
            className="material-symbols-outlined absolute right-6 top-6 text-on-primary/20 text-8xl rotate-12"
            style={{ fontVariationSettings: "'wght' 100" }}
          >
            rocket_launch
          </span>
        </div>

        {/* Optimization Card */}
        <div className="col-span-12 lg:col-span-3 bg-surface-container-high rounded-xl p-6 flex flex-col items-center justify-center text-center">
          <div className="relative w-28 h-28 mb-4">
            <svg className="w-full h-full -rotate-90">
              <circle className="text-surface-container-low" cx="56" cy="56" fill="transparent" r="48" stroke="currentColor" strokeWidth="8" />
              <circle
                className="text-tertiary-container"
                cx="56" cy="56" fill="transparent" r="48"
                stroke="currentColor" strokeWidth="8"
                strokeDasharray="301.6" strokeDashoffset="60.32"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-on-surface">80%</span>
              <span className="text-[9px] uppercase tracking-tighter text-on-surface-variant font-bold">Optimization</span>
            </div>
          </div>
          <h4 className="text-sm font-semibold text-on-surface">Model Health</h4>
          <p className="text-xs text-on-surface-variant mt-1">Obsidian-v4: Stable</p>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className="bg-surface-container-low hover:bg-surface-container border border-outline-variant/10 rounded-xl p-4 flex items-center space-x-4 cursor-pointer transition-all active:scale-95"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.iconClass}`}>
                <span className="material-symbols-outlined">{action.icon}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface">{action.title}</p>
                <p className="text-xs text-on-surface-variant">{action.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        {/* Recent Creations */}
        <div className="col-span-12 xl:col-span-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-headline text-on-surface">Recent Creations</h3>
            <Link href="/gallery" className="text-primary text-xs font-semibold hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Ethereal Displacement Map", model: "Obsidian-v4", time: "2m ago" },
              { title: "Brutalist Data Structure", model: "Obsidian-v4", time: "45m ago" },
              { title: "Tonal Flow Synthesis", model: "NLP-Gen-v2", time: "3h ago" },
              { title: "Neural Core Visualization", model: "Titan-v1", time: "1d ago" },
            ].map((item) => (
              <Link
                key={item.title}
                href="/result"
                className="bg-surface-container rounded-xl overflow-hidden group"
              >
                <div className="h-48 overflow-hidden relative bg-surface-container-low">
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 via-tertiary/5 to-surface-container-low flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant/20 text-5xl">image</span>
                  </div>
                  <div className="absolute top-3 left-3 bg-surface/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-primary uppercase tracking-widest">
                    {item.model}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-sm font-semibold text-on-surface mb-1">{item.title}</h4>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-on-surface-variant">Modified {item.time}</p>
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full border-2 border-surface bg-surface-container-highest" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Efficiency & Side Stats */}
        <div className="col-span-12 xl:col-span-4 space-y-6">
          <div className="bg-surface-container rounded-xl p-6">
            <h3 className="text-lg font-bold font-headline text-on-surface mb-6">Resource Efficiency</h3>
            <div className="space-y-6">
              {efficiencyStats.map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-on-surface-variant">{stat.label}</span>
                    <span className="text-xs text-on-surface">{stat.pct}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${stat.barClass}`}
                      style={{ width: `${stat.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-outline-variant/10 text-center">
              <p className="text-[10px] uppercase tracking-widest text-on-surface-variant/50 font-bold mb-4">
                Real-time Performance
              </p>
              <div className="flex justify-center space-x-6">
                <div>
                  <p className="text-xl font-bold text-on-surface">1.2s</p>
                  <p className="text-[9px] text-on-surface-variant">Latency</p>
                </div>
                <div className="w-px h-8 bg-outline-variant/20" />
                <div>
                  <p className="text-xl font-bold text-on-surface">4.8k</p>
                  <p className="text-[9px] text-on-surface-variant">Ops/sec</p>
                </div>
              </div>
            </div>
          </div>

          {/* Intelligence Badge */}
          <div className="bg-surface-container-low border border-tertiary/10 rounded-xl p-5 flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-tertiary/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-tertiary animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>
                bolt
              </span>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-on-surface">Auto-scaling Active</h4>
              <p className="text-xs text-on-surface-variant mt-1">
                Obsidian detected peak load and provisioned 2 additional GPU nodes automatically.
              </p>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-surface-container-low border border-outline-variant/10 rounded-xl p-5">
            <h4 className="text-sm font-semibold text-on-surface mb-4">Recent Notifications</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="w-2 h-2 mt-1.5 bg-primary rounded-full" />
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Model <span className="text-on-surface font-medium">Obsidian-v4</span> fine-tuning completed successfully.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-2 h-2 mt-1.5 bg-on-surface-variant/30 rounded-full" />
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Export of <span className="text-on-surface font-medium">Dataset_Final.zip</span> is ready for download.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
