import Link from "next/link";

export default function AuthPage() {
  return (
    <div className="flex h-screen w-full bg-surface font-body text-on-surface-variant overflow-hidden">
      {/* Left Side: Cinematic Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-container-lowest items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-surface-container-lowest via-primary/5 to-tertiary/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        </div>
        <div className="relative z-10 px-16 max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl ai-pulse-gradient flex items-center justify-center obsidian-shadow">
              <span className="material-symbols-outlined text-on-primary-fixed text-2xl">auto_awesome</span>
            </div>
            <span className="font-headline font-extrabold text-3xl text-on-surface tracking-tighter">
              Obsidian AI
            </span>
          </div>
          <h1 className="font-headline text-5xl font-bold text-on-surface leading-tight mb-6">
            The architect of your <span className="text-primary">digital legacy.</span>
          </h1>
          <p className="text-lg text-on-surface-variant/80 max-w-md">
            Harness the power of generative intelligence to structure, scale, and secure your creative workflow within a singular obsidian vault.
          </p>
          <div className="mt-16 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-surface bg-surface-container-highest flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">person</span>
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-on-surface-variant">
              Trusted by 2,000+ architects of the future
            </span>
          </div>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="w-full lg:w-1/2 bg-surface flex flex-col items-center justify-center px-6 md:px-12 relative">
        {/* Onboarding Progress */}
        <div className="absolute top-12 right-12 flex items-center gap-4">
          <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant/60 font-semibold">
            Step 01 / 03
          </span>
          <div className="flex gap-1.5">
            <div className="h-1 w-6 rounded-full bg-primary" />
            <div className="h-1 w-6 rounded-full bg-surface-container-highest" />
            <div className="h-1 w-6 rounded-full bg-surface-container-highest" />
          </div>
        </div>

        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-10 lg:hidden flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg ai-pulse-gradient flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-fixed text-lg">auto_awesome</span>
            </div>
            <span className="font-headline font-bold text-xl text-on-surface tracking-tight">
              Obsidian AI
            </span>
          </div>

          <div className="mb-8">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">Create your account</h2>
            <p className="text-on-surface-variant">Experience the next generation of AI design tools.</p>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-2xl bg-surface-container border border-outline-variant/15 hover:bg-surface-bright transition-all duration-300 active:scale-95">
              <span className="material-symbols-outlined text-xl text-on-surface">language</span>
              <span className="text-sm font-medium text-on-surface">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-2xl bg-surface-container border border-outline-variant/15 hover:bg-surface-bright transition-all duration-300 active:scale-95">
              <span className="material-symbols-outlined text-xl text-on-surface" style={{ fontVariationSettings: "'FILL' 1" }}>
                smartphone
              </span>
              <span className="text-sm font-medium text-on-surface">Apple</span>
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-surface px-4 font-label uppercase tracking-widest text-on-surface-variant/40 font-bold">
                Or continue with email
              </span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-label font-bold text-on-surface-variant/70 uppercase tracking-widest px-1" htmlFor="email">
                Email Address
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-primary transition-colors">
                  mail
                </span>
                <input
                  className="w-full pl-12 pr-4 py-3.5 bg-surface-container-lowest border border-outline-variant/15 rounded-2xl text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  id="email"
                  name="email"
                  placeholder="name@company.com"
                  type="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-label font-bold text-on-surface-variant/70 uppercase tracking-widest px-1" htmlFor="password">
                Password
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-primary transition-colors">
                  lock
                </span>
                <input
                  className="w-full pl-12 pr-12 py-3.5 bg-surface-container-lowest border border-outline-variant/15 rounded-2xl text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  type="password"
                />
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 hover:text-on-surface transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 px-1 pb-2">
              <input
                className="w-4 h-4 rounded border-outline-variant bg-surface-container text-primary focus:ring-primary/20 focus:ring-offset-surface"
                id="terms"
                type="checkbox"
              />
              <label className="text-xs text-on-surface-variant/60 leading-snug" htmlFor="terms">
                I agree to the{" "}
                <Link href="/credits" className="text-primary hover:underline transition-all">Terms of Service</Link> and{" "}
                <Link href="/settings" className="text-primary hover:underline transition-all">Privacy Policy</Link>.
              </label>
            </div>
            <Link
              href="/dashboard"
              className="w-full py-4 px-6 rounded-2xl ai-pulse-gradient text-on-primary-fixed font-headline font-bold text-base obsidian-shadow hover:opacity-90 active:scale-[0.98] transition-all duration-300 block text-center"
            >
              Create Account
            </Link>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-on-surface-variant/70">
              Already have an account?
              <Link href="/dashboard" className="font-semibold text-primary hover:text-on-surface transition-colors ml-1">
                Sign In
              </Link>
            </p>
          </div>

          <div className="mt-16 flex items-center justify-center gap-2 opacity-20 grayscale">
            <div className="w-2 h-2 rounded-full bg-on-surface-variant" />
            <div className="w-2 h-2 rounded-full bg-on-surface-variant" />
            <div className="w-2 h-2 rounded-full bg-on-surface-variant" />
          </div>
        </div>

        <div className="absolute bottom-10 text-center">
          <p className="text-[10px] font-label font-medium uppercase tracking-[0.2em] text-on-surface-variant/30">
            &copy; 2024 Obsidian Labs. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
