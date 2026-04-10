import Link from "next/link";

export default function LandingPage() {
  const workflowSteps = [
    { num: "1", title: "Draft", desc: "Write your architectural intent using natural language.", badgeClass: "border-primary/40 text-primary" },
    { num: "2", title: "Synthesize", desc: "The engine constructs multiple latent variations.", badgeClass: "border-tertiary/40 text-tertiary" },
    { num: "3", title: "Refine", desc: "Iterate with brush-ups and granular parameter tuning.", badgeClass: "border-primary/40 text-primary" },
    { num: "4", title: "Export", desc: "Deploy high-resolution assets for any production.", badgeClass: "border-on-surface/20 text-on-surface" },
  ];

  return (
    <div className="bg-background text-on-surface font-body">
      {/* TopNavBar */}
      <nav className="fixed top-0 right-0 w-full z-50 bg-surface/70 backdrop-blur-xl flex justify-between items-center h-16 px-8">
        <div className="flex items-center gap-8">
          <span className="font-headline font-bold text-xl tracking-tight text-on-surface">
            Obsidian AI
          </span>
          <div className="hidden md:flex gap-6">
            <Link href="#features" className="text-primary-container font-semibold font-label text-sm tracking-wide">
              Models
            </Link>
            <Link href="#workflow" className="text-on-surface-variant hover:text-on-surface transition-colors font-label text-sm tracking-wide">
              API
            </Link>
            <Link href="#pricing" className="text-on-surface-variant hover:text-on-surface transition-colors font-label text-sm tracking-wide">
              Docs
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth" className="text-on-surface-variant font-label text-sm hover:text-on-surface transition-colors">
            Sign In
          </Link>
          <Link
            href="/auth"
            className="bg-primary-container text-on-primary-container px-4 py-1.5 rounded-md font-semibold text-sm active:opacity-80 transition-all"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full -z-10" />
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/15">
              <span className="material-symbols-outlined text-sm text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                auto_awesome
              </span>
              <span className="text-label text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">
                v4.0 Obsidian Engine Now Live
              </span>
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-on-surface leading-[1.1]">
              Unleash Your Creative <br />
              <span className="text-transparent bg-clip-text ai-pulse-gradient">Potential with AI</span>
            </h1>
            <p className="max-w-xl mx-auto text-on-surface-variant text-lg md:text-xl leading-relaxed">
              The architect&apos;s choice for generative content. Precision-engineered models for creators who demand absolute control and aesthetic excellence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/auth"
                className="ai-pulse-gradient text-on-tertiary-container px-8 py-4 rounded-xl font-headline font-bold text-lg shadow-[0_0_20px_rgba(160,120,255,0.3)] hover:scale-[1.02] transition-transform"
              >
                Start Creating
              </Link>
              <Link
                href="/dashboard"
                className="bg-surface-container-low border border-outline-variant/15 text-on-surface px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-surface-container-high transition-colors"
              >
                Launch Dashboard
              </Link>
            </div>
          </div>
        </section>

        {/* Product Mockup */}
        <section className="px-6 py-12">
          <div className="max-w-6xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-tertiary/20 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
            <div className="relative bg-surface-container-low rounded-xl overflow-hidden shadow-2xl border border-outline-variant/10">
              <div className="h-12 bg-surface-container-high flex items-center px-6 gap-2 border-b border-outline-variant/5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-error/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-tertiary/40" />
                </div>
                <div className="mx-auto bg-surface-container-lowest px-4 py-1 rounded-md text-[10px] text-on-surface-variant font-label">
                  obsidian-ai-studio / project-elysium
                </div>
              </div>
              <div className="flex h-[500px]">
                <div className="w-16 bg-surface-container-lowest flex flex-col items-center py-6 gap-6">
                  <span className="material-symbols-outlined text-primary">brush</span>
                  <span className="material-symbols-outlined text-on-surface-variant">image</span>
                  <span className="material-symbols-outlined text-on-surface-variant">layers</span>
                  <span className="material-symbols-outlined text-on-surface-variant">settings</span>
                </div>
                <div className="flex-1 p-8 grid grid-cols-2 gap-8 bg-surface-container">
                  <div className="space-y-4">
                    <div className="p-6 bg-surface-container-low rounded-xl border border-outline-variant/10">
                      <label className="text-[10px] uppercase font-bold text-on-surface-variant mb-2 block">
                        Primary Prompt
                      </label>
                      <p className="text-sm text-on-surface">
                        &ldquo;Cinematic architectural photography of a digital monolith emerging from a dark obsidian lake under a violet nebula sky...&rdquo;
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
                        <label className="text-[10px] uppercase font-bold text-on-surface-variant mb-1 block">
                          Contrast
                        </label>
                        <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                          <div className="h-full w-4/5 bg-primary" />
                        </div>
                      </div>
                      <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
                        <label className="text-[10px] uppercase font-bold text-on-surface-variant mb-1 block">
                          Entropy
                        </label>
                        <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                          <div className="h-full w-1/3 bg-tertiary" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-surface-container-lowest overflow-hidden shadow-inner flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <span className="material-symbols-outlined text-on-surface-variant/30 text-6xl">image</span>
                      <p className="text-xs text-on-surface-variant/40">Generated preview</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-24 px-6 bg-surface-container-low" id="features">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 p-8 rounded-xl bg-surface-container border border-outline-variant/5">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">model_training</span>
              </div>
              <h3 className="font-headline text-xl font-bold">Next-Gen Models</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Access our proprietary Obsidian v4 models optimized for high-fidelity photorealism and artistic depth.
              </p>
            </div>
            <div className="space-y-4 p-8 rounded-xl bg-surface-container border border-outline-variant/5">
              <div className="w-12 h-12 rounded-lg bg-tertiary/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-tertiary">tune</span>
              </div>
              <h3 className="font-headline text-xl font-bold">Precision Control</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Fine-tune every parameter from grain structure to light leakage with our granular architectural slider system.
              </p>
            </div>
            <div className="space-y-4 p-8 rounded-xl bg-surface-container border border-outline-variant/5">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-secondary">groups</span>
              </div>
              <h3 className="font-headline text-xl font-bold">Instant Collaboration</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Share live studio sessions with your team. Review, edit, and iterate on generative outputs in real-time.
              </p>
            </div>
          </div>
        </section>

        {/* AI Workflow Section */}
        <section className="py-32 px-6" id="workflow">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="font-headline text-4xl font-bold mb-4">Prompt to Final Result</h2>
              <p className="text-on-surface-variant max-w-lg mx-auto">
                A seamless workflow designed for the modern professional architect of digital experiences.
              </p>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 relative">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-primary/20 via-tertiary/20 to-primary/20 -translate-y-1/2 hidden md:block" />
              {workflowSteps.map((step) => (
                <div key={step.num} className="flex-1 relative z-10 w-full">
                  <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10 text-center space-y-4">
                    <div className={`w-10 h-10 rounded-full bg-surface-container-high mx-auto flex items-center justify-center border font-bold ${step.badgeClass}`}>
                      {step.num}
                    </div>
                    <h4 className="font-bold">{step.title}</h4>
                    <p className="text-xs text-on-surface-variant">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credits System Section */}
        <section className="py-24 px-6 bg-surface-container-low overflow-hidden relative">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <div className="inline-block px-3 py-1 rounded-full bg-secondary-container/30 text-secondary text-[10px] font-bold uppercase tracking-wider">
                The Economy
              </div>
              <h2 className="font-headline text-4xl font-bold">Transparent Credit Flow</h2>
              <p className="text-on-surface-variant text-lg">
                We believe in pay-per-value. No hidden fees, no complex tiers. Just a simple workflow that respects your project budget.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {["Sign-up for 50 Free Credits", "1 Credit = 1 Generation", "Roll-over unused credits", "Commercial rights included"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                      <span className="text-sm font-bold">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="flex-1 w-full max-w-md">
              <div className="bg-surface-container rounded-xl border border-outline-variant/15 p-8 shadow-2xl relative">
                <div className="absolute -top-10 -right-10 w-32 h-32 ai-pulse-gradient blur-3xl opacity-20" />
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <span className="font-headline font-bold text-xl">Current Balance</span>
                    <span className="text-3xl font-headline font-extrabold text-primary">1,240</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
                        </div>
                        <span className="text-sm">Auto-Recharge</span>
                      </div>
                      <div className="w-10 h-5 bg-primary/20 rounded-full relative">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-primary rounded-full" />
                      </div>
                    </div>
                    <button className="w-full py-4 bg-surface-container-highest rounded-xl font-bold hover:bg-surface-bright transition-colors">
                      Buy 5,000 Credits - $49
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Teaser */}
        <section className="py-24 px-6 bg-surface-container-lowest" id="pricing">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <h2 className="font-headline text-4xl font-bold">Premium Power, Simple Pricing</h2>
              <p className="text-on-surface-variant">The only tool you need to manifest your imagination.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="p-8 rounded-xl bg-surface-container border border-outline-variant/10 flex flex-col">
                <h3 className="text-xl font-bold mb-2">Pay-as-you-go</h3>
                <p className="text-sm text-on-surface-variant mb-6">For occasional projects and experimentation.</p>
                <div className="text-4xl font-headline font-extrabold mb-8">
                  $0<span className="text-lg font-normal text-on-surface-variant">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {["$0.10 per credit", "Standard Generation", "Community Access"].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-primary text-sm">done</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth"
                  className="w-full py-4 bg-surface-container-high rounded-xl font-bold hover:bg-surface-bright transition-colors text-center block"
                >
                  Get Started
                </Link>
              </div>
              <div className="p-8 rounded-xl bg-surface-container border-2 border-primary/40 flex flex-col relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 ai-pulse-gradient px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-on-tertiary-container shadow-lg">
                  Most Popular
                </div>
                <h3 className="text-xl font-bold mb-2">Architect Pro</h3>
                <p className="text-sm text-on-surface-variant mb-6">For serious creators building the future.</p>
                <div className="text-4xl font-headline font-extrabold mb-8">
                  $49<span className="text-lg font-normal text-on-surface-variant">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {["5,000 Credits included", "Priority GPU Access", "Private Studio Sessions", "Commercial License"].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-primary text-sm">done</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth"
                  className="w-full py-4 ai-pulse-gradient text-on-tertiary-container rounded-xl font-bold hover:scale-[1.02] transition-transform text-center block"
                >
                  Start 14-Day Free Trial
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-40 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(128,131,255,0.1),transparent)] -z-10" />
          <div className="max-w-3xl mx-auto text-center space-y-10">
            <h2 className="font-headline text-5xl font-bold tracking-tight">
              Ready to build your <br /> next masterpiece?
            </h2>
            <p className="text-xl text-on-surface-variant">
              Join 50,000+ creators and start your journey with Obsidian AI today.
            </p>
            <Link
              href="/auth"
              className="inline-block ai-pulse-gradient text-on-tertiary-container px-12 py-5 rounded-xl font-headline font-extrabold text-xl shadow-[0_20px_40px_rgba(160,120,255,0.2)] hover:shadow-[0_20px_50px_rgba(160,120,255,0.4)] transition-all"
            >
              Initialize Project Now
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/10 pt-20 pb-12 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
          <div className="col-span-2 space-y-6">
            <span className="font-headline font-bold text-2xl tracking-tight text-on-surface">Obsidian AI</span>
            <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
              Defining the next era of high-end generative content. Precision, performance, and aesthetic excellence.
            </p>
          </div>
          {[
            { title: "Product", links: ["Models", "AI Studio", "API Docs", "Roadmap"] },
            { title: "Company", links: ["About Us", "Careers", "Journal", "Contact"] },
            { title: "Resources", links: ["Help Center", "Guidelines", "Prompting", "Showcase"] },
            { title: "Legal", links: ["Privacy", "Terms", "Cookies", "License"] },
          ].map((col) => (
            <div key={col.title}>
              <h5 className="font-bold text-sm mb-6">{col.title}</h5>
              <ul className="space-y-4 text-sm text-on-surface-variant">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="/auth" className="hover:text-primary transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant">&copy; 2024 Obsidian AI Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary/40 animate-pulse" /> Systems Operational
            </span>
            <span className="text-xs text-on-surface-variant">Built on Obsidian v4.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
