const usageBars = [40, 65, 45, 85, 30, 55, 95, 60, 40, 75, 100];

const usageHistory = [
  { icon: "psychology", label: "Llama 3 Instruct 70B", time: "May 24, 2024 • 14:22 PM", amount: "- 120 CR" },
  { icon: "palette", label: "Stable Diffusion XL", time: "May 24, 2024 • 11:05 AM", amount: "- 45 CR" },
  { icon: "auto_fix_high", label: "Contextual Upscaling", time: "May 23, 2024 • 18:45 PM", amount: "- 210 CR" },
];

const plans = [
  {
    name: "Starter Pack",
    price: "$29.00",
    credits: "2,500 Credits",
    icon: "rocket_launch",
    accent: "bg-surface-variant/30 text-on-surface-variant",
    button: "border border-outline-variant/30 hover:bg-on-surface hover:text-surface",
    cta: "Choose Starter",
    features: ["Standard AI Models", "720p Image Generation", "Priority Support"],
    unavailable: [2],
  },
  {
    name: "Creator Pack",
    price: "$99.00",
    credits: "10,000 Credits",
    icon: "auto_awesome",
    accent: "bg-primary/20 text-primary",
    featured: true,
    button: "bg-primary text-on-primary hover:shadow-[0_0_25px_rgba(192,193,255,0.4)]",
    cta: "Get Creator Pack",
    features: ["All Advanced Models", "4K Ultra-HD Rendering", "Priority GPU Queue"],
  },
  {
    name: "Enterprise",
    price: "$449.00",
    credits: "50,000 Credits",
    icon: "hub",
    accent: "bg-surface-variant/30 text-on-surface-variant",
    button: "border border-outline-variant/30 hover:bg-on-surface hover:text-surface",
    cta: "Contact Sales",
    features: ["Multi-User Collaboration", "Dedicated API Endpoint", "24/7 Concierge Support"],
  },
];

export default function CreditsPage() {
  return (
    <div className="px-8 pt-8 pb-12 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-headline font-bold text-on-surface tracking-tight">Credits &amp; Billing</h1>
            <p className="text-on-surface-variant mt-2 max-w-xl">
              Manage your computational power. Obsidian AI uses credits to process complex neural architectures and high-fidelity generations.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-surface-container-high rounded-xl text-on-surface font-semibold hover:bg-surface-bright transition-all active:scale-95" type="button">
              Download Invoices
            </button>
            <button className="px-6 py-3 bg-primary-container text-on-primary-container rounded-xl font-semibold hover:bg-primary transition-all shadow-[0_0_20px_rgba(128,131,255,0.2)] active:scale-95" type="button">
              Manage Plan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-5 bg-surface-container-low rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_balance_wallet
              </span>
            </div>
            <div>
              <p className="text-sm font-label uppercase tracking-widest text-on-surface-variant font-semibold">Available Balance</p>
              <div className="flex items-baseline gap-2 mt-4">
                <h2 className="text-6xl font-headline font-bold text-on-surface">14,280</h2>
                <span className="text-xl text-primary font-semibold">CR</span>
              </div>
              <p className="text-on-surface-variant mt-2">Estimated 48 hours of compute remaining at current rate.</p>
            </div>
            <div className="mt-12">
              <button className="w-full py-4 obsidian-gradient rounded-xl text-on-primary font-bold text-lg hover:shadow-[0_0_30px_rgba(160,120,255,0.3)] transition-all active:scale-[0.98]" type="button">
                Buy Credits
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 bg-surface-container rounded-2xl p-8 flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-headline font-semibold">Credit Consumption</h3>
                <p className="text-sm text-on-surface-variant">Usage trends over the last 30 days</p>
              </div>
              <select className="bg-surface-container-low border-none rounded-lg text-sm text-on-surface-variant focus:ring-1 focus:ring-primary/30">
                <option>Last 30 Days</option>
                <option>Last 7 Days</option>
              </select>
            </div>
            <div className="flex-1 flex items-end gap-2 min-h-[160px]">
              {usageBars.map((height, index) => {
                const highlighted = [3, 6, 10].includes(index);
                return (
                  <div
                    key={`${height}-${index}`}
                    className={`flex-1 rounded-t-lg cursor-pointer relative group transition-all ${highlighted ? "bg-primary/20 border-t-2 border-primary hover:bg-primary/40" : "bg-surface-variant/30 hover:bg-primary/40"}`}
                    style={{ height: `${height}%` }}
                  >
                    {highlighted ? (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-label opacity-0 group-hover:opacity-100 transition-opacity">
                        {index === 3 ? "940" : index === 6 ? "1.1k" : "1.2k"}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between mt-4 px-1">
              <span className="text-[10px] font-label text-outline uppercase">Week 1</span>
              <span className="text-[10px] font-label text-outline uppercase">Week 2</span>
              <span className="text-[10px] font-label text-outline uppercase">Week 3</span>
              <span className="text-[10px] font-label text-outline uppercase">Today</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 bg-surface-container-low rounded-2xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-headline font-semibold">Usage History</h3>
              <button className="text-sm text-primary font-semibold hover:underline" type="button">
                View All
              </button>
            </div>
            <div className="space-y-1">
              {usageHistory.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between p-4 hover:bg-surface-container rounded-xl transition-colors group ${index > 0 ? "border-t border-outline-variant/5" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                      <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    </div>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-xs text-on-surface-variant">{item.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-error">{item.amount}</p>
                    <p className="text-[10px] text-outline uppercase font-label">Success</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-surface-container rounded-2xl p-8 border border-outline-variant/10">
              <h3 className="text-lg font-headline font-semibold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">help_outline</span>
                Credit FAQ
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-on-surface mb-1">What are credits?</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Credits are universal units used to pay for GPU time, token usage, and premium API access.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface mb-1">Do credits expire?</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Credits purchased via packs are valid for 12 months. Subscription credits reset monthly.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface mb-1">Refund policy?</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Unused credits can be refunded within 14 days of purchase. Contact support for assistance.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-surface-container-high to-surface-container rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-5">
                <span className="material-symbols-outlined text-[80px]">lightbulb</span>
              </div>
              <p className="text-xs font-label text-primary font-bold uppercase mb-2">Pro Tip</p>
              <p className="text-sm font-medium leading-snug">Switch to annual billing to save 20% on all credit packs automatically.</p>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold">Refill Your Account</h2>
            <p className="text-on-surface-variant mt-2">Select a pack that fits your current workflow</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 flex flex-col items-center text-center transition-all ${plan.featured ? "bg-surface-container relative shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-primary/20 scale-105 z-10" : "bg-surface-container-low hover:bg-surface-container border border-transparent hover:border-outline-variant/20"}`}
              >
                {plan.featured ? (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-on-primary text-[10px] font-bold uppercase tracking-widest">
                    Recommended
                  </div>
                ) : null}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${plan.accent}`}>
                  <span className="material-symbols-outlined">{plan.icon}</span>
                </div>
                <h3 className="text-xl font-headline font-bold">{plan.name}</h3>
                <p className="text-3xl font-bold mt-4">{plan.price}</p>
                <p className={`text-sm mt-2 ${plan.featured ? "text-primary font-semibold" : "text-on-surface-variant"}`}>{plan.credits}</p>
                <ul className="mt-8 space-y-3 w-full text-sm text-left">
                  {plan.features.map((feature, index) => {
                    const unavailable = plan.unavailable?.includes(index);
                    return (
                      <li key={feature} className={`flex items-center gap-3 ${unavailable ? "text-on-surface-variant opacity-40" : "text-on-surface-variant"}`}>
                        <span className={`material-symbols-outlined text-lg ${unavailable ? "" : "text-primary"}`}>{unavailable ? "cancel" : "check_circle"}</span>
                        {feature}
                      </li>
                    );
                  })}
                </ul>
                <button className={`w-full mt-10 py-3 rounded-xl font-semibold transition-all ${plan.button}`} type="button">
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pb-8">
          <p className="text-xs text-outline/60 max-w-2xl mx-auto">
            All transactions are secure and encrypted. Credits are added instantly to your balance after successful payment confirmation. By purchasing, you agree to our{" "}
            <Link className="underline" href="/auth">
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
import Link from "next/link";
