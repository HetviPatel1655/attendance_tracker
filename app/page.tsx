import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 overflow-hidden">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <span className="font-semibold text-[15px] text-gray-900 dark:text-white tracking-tight">HajariPatrak</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Link href="/login" className="px-3.5 py-1.5 text-[13px] font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
              Log in
            </Link>
            <Link href="/signup" className="px-3.5 py-1.5 text-[13px] font-medium bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-all shadow-sm">
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-teal-100/40 dark:bg-teal-900/20 rounded-full blur-3xl" />
          <div className="absolute top-20 -left-40 w-[400px] h-[400px] bg-cyan-100/30 dark:bg-cyan-900/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/30 border border-teal-200/60 dark:border-teal-800/40 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              <span className="text-xs font-medium text-teal-700 dark:text-teal-300">Used by 50+ businesses across Gujarat</span>
            </div>
            <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-bold text-gray-900 dark:text-white leading-[1.1] tracking-tight">
              Attendance and payroll,{" "}
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">sorted.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-lg">
              Replace your register and calculator with one app.
              Mark hajari daily, payroll calculates itself at month end.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-all shadow-md shadow-teal-600/20 hover:shadow-lg hover:shadow-teal-600/25"
              >
                Start free — no card needed
              </Link>
              <Link
                href="#how"
                className="group px-5 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all flex items-center gap-1.5"
              >
                See how it works
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
            </div>
          </div>

          {/* Mock dashboard */}
          <div className="mt-16 relative">
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl shadow-gray-200/50 dark:shadow-black/30 overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="ml-3 text-[11px] text-gray-400 font-mono">app.hajaripatrak.com/attendance</span>
              </div>
              <div className="p-5 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Today&apos;s Attendance</h3>
                    <p className="text-xs text-gray-400 mt-0.5">14 December 2026</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded">P: 12</span>
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded">H: 2</span>
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded">A: 1</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { name: "Ramesh Patel", phone: "98765 43210", status: "P", color: "green" },
                    { name: "Suresh Kumar", phone: "87654 32109", status: "P", color: "green" },
                    { name: "Mahesh Bhatt", phone: "76543 21098", status: "H", color: "yellow" },
                    { name: "Dinesh Sharma", phone: "65432 10987", status: "P", color: "green" },
                  ].map((w) => (
                    <div key={w.name} className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                      <div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{w.name}</span>
                        <p className="text-[11px] text-gray-400">{w.phone}</p>
                      </div>
                      <div className="flex gap-1">
                        <span className={`w-7 h-7 flex items-center justify-center rounded text-[11px] font-semibold ${w.status === "P" ? "bg-green-500 text-white" : w.status === "H" ? "bg-yellow-500 text-white" : "bg-gray-200 text-gray-500"}`}>P</span>
                        <span className={`w-7 h-7 flex items-center justify-center rounded text-[11px] font-semibold ${w.status === "H" ? "bg-yellow-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-400"}`}>H</span>
                        <span className="w-7 h-7 flex items-center justify-center rounded text-[11px] font-semibold bg-gray-100 dark:bg-gray-700 text-gray-400">A</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-teal-200/20 dark:bg-teal-800/10 rounded-full blur-2xl" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-5 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {[
            { value: "50+", label: "Businesses" },
            { value: "2,000+", label: "Workers tracked" },
            { value: "99.9%", label: "Uptime" },
            { value: "< 2s", label: "Load time" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{s.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              Everything your workforce needs
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-md mx-auto text-sm">
              No training required. If your team can use WhatsApp, they can use this.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /><path d="m9 16 2 2 4-4" /></svg>}
              title="One-tap attendance"
              description="Present, half-day, absent, overtime — mark it and move on. No forms, no paperwork."
            />
            <FeatureCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>}
              title="Auto payroll"
              description="Set a daily rate per worker. We count present days, half days, overtime — and give you the total."
            />
            <FeatureCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>}
              title="Admin & manager roles"
              description="Supervisors mark attendance. Admins handle payroll, settings, and user management."
            />
            <FeatureCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>}
              title="Phone-first design"
              description="Built for mobile. Install from browser — works offline, no app store, no storage wasted."
            />
            <FeatureCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>}
              title="Isolated workspaces"
              description="Each business is completely separate. Your data, your workers, your payroll — only yours."
            />
            <FeatureCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
              title="Overtime tracking"
              description="Mark overtime separately. It automatically counts as double in payroll calculations."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-gray-50 dark:bg-gray-900/40 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              Set up in 5 minutes, use every day
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-0">
            <StepRow
              number="1"
              title="Register your business"
              description="Pick a name, enter your email, set a password. You're the admin."
              isLast={false}
            />
            <StepRow
              number="2"
              title="Add workers and managers"
              description="Enter names and phone numbers. Add a manager for each site if needed."
              isLast={false}
            />
            <StepRow
              number="3"
              title="Mark attendance every day"
              description="Open the app, tap P / H / A for each worker. 15 workers takes under a minute."
              isLast={false}
            />
            <StepRow
              number="4"
              title="Check payroll at month end"
              description="Open payroll, set rates if you haven't. Everything is already calculated."
              isLast={true}
            />
          </div>
        </div>
      </section>

      {/* Testimonial / Quote */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="mx-auto text-teal-200 dark:text-teal-800 mb-6">
            <path d="M11 7.05V4c-3.73.49-6.98 2.86-8.74 6.14-.54 1.01-.78 2.11-.78 3.22 0 2.21 1.79 4 4 4s4-1.79 4-4-1.79-4-4-4c-.21 0-.41.02-.61.05C5.96 6.74 8.21 5.03 11 4.05V7.05zm13 0V4c-3.73.49-6.98 2.86-8.74 6.14-.54 1.01-.78 2.11-.78 3.22 0 2.21 1.79 4 4 4s4-1.79 4-4-1.79-4-4-4c-.21 0-.41.02-.61.05C19.96 6.74 22.21 5.03 24 4.05V7.05z" />
          </svg>
          <blockquote className="text-xl sm:text-2xl font-medium text-gray-900 dark:text-white leading-relaxed">
            &ldquo;We used to spend 2 hours every month end calculating wages from the register.
            Now I just open payroll and it&apos;s done.&rdquo;
          </blockquote>
          <div className="mt-6">
            <p className="font-semibold text-gray-900 dark:text-white text-sm">Rajesh Patel</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Factory Owner, Ahmedabad</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 to-teal-700 dark:from-teal-700 dark:to-teal-800" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
        <div className="relative max-w-6xl mx-auto px-5 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Your team&apos;s attendance, under control.
          </h2>
          <p className="mt-3 text-teal-100 text-base max-w-md mx-auto">
            Free to start. Takes less time to set up than making chai.
          </p>
          <Link
            href="/signup"
            className="inline-block mt-8 px-6 py-3 bg-white text-teal-700 font-semibold text-sm rounded-lg hover:bg-teal-50 transition-all shadow-lg shadow-teal-900/20"
          >
            Create your free account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400">
        <div className="max-w-6xl mx-auto px-5 py-12">
          <div className="grid sm:grid-cols-4 gap-8">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
                <span className="font-semibold text-sm text-white">HajariPatrak</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Simple attendance and payroll management for factories, contractors, and small businesses across India.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#how" className="hover:text-white transition-colors">How it works</Link></li>
                <li><Link href="/signup" className="hover:text-white transition-colors">Sign up</Link></li>
                <li><Link href="/login" className="hover:text-white transition-colors">Log in</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="cursor-default">help@hajaripatrak.com</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-gray-800 text-xs">
            &copy; 2026 HajariPatrak. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-5 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 hover:border-teal-200 dark:hover:border-teal-800/60 hover:shadow-sm transition-all">
      <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-[13px] mt-1.5 leading-relaxed">{description}</p>
    </div>
  );
}

function StepRow({ number, title, description, isLast }: { number: string; title: string; description: string; isLast: boolean }) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
          {number}
        </div>
        {!isLast && <div className="w-px flex-1 bg-teal-200 dark:bg-teal-800 my-1" />}
      </div>
      <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{title}</h3>
        <p className="text-gray-500 dark:text-gray-400 text-[13px] mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
