import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Navbar */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <span className="font-bold text-xl text-gray-900 dark:text-white">AttendTrack</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full mb-6">
          Trusted by businesses across India
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
          Worker Attendance &<br />Payroll Made Simple
        </h1>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Track daily attendance, manage workers, and calculate payroll — all from your phone.
          Built for factories, construction sites, and small businesses.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-center transition-colors"
          >
            Start Free Trial
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-8 py-3.5 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl text-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Everything you need to manage your workforce
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon="📋"
            title="Daily Attendance"
            description="Mark present, half-day, or absent for each worker with one tap. Works on any device."
          />
          <FeatureCard
            icon="👷"
            title="Worker Management"
            description="Add workers with their phone numbers. Activate or deactivate anytime."
          />
          <FeatureCard
            icon="💰"
            title="Automatic Payroll"
            description="Set daily rates and get monthly payroll calculated automatically from attendance."
          />
          <FeatureCard
            icon="👥"
            title="Team Roles"
            description="Add admins and managers. Managers handle attendance, admins control everything."
          />
          <FeatureCard
            icon="🏢"
            title="Multi-Organization"
            description="Each business gets its own isolated workspace. Your data stays yours."
          />
          <FeatureCard
            icon="📱"
            title="Mobile First"
            description="Designed for phones. Install as an app — no app store needed."
          />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Get started in 3 steps
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <StepCard
              step="1"
              title="Create your org"
              description="Sign up with your business name and email. Takes 30 seconds."
            />
            <StepCard
              step="2"
              title="Add your workers"
              description="Enter worker names and phone numbers. Invite managers to help."
            />
            <StepCard
              step="3"
              title="Start tracking"
              description="Mark attendance daily. View payroll at month end. That's it."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          Ready to simplify your attendance?
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
          Free to start. No credit card required.
        </p>
        <Link
          href="/signup"
          className="inline-block mt-8 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
        >
          Create Your Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">AttendTrack</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} AttendTrack. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700">
      <span className="text-3xl">{icon}</span>
      <h3 className="font-semibold text-gray-900 dark:text-white mt-3">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{description}</p>
    </div>
  );
}

function StepCard({ step, title, description }: { step: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mx-auto text-lg">
        {step}
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-white mt-4">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{description}</p>
    </div>
  );
}
