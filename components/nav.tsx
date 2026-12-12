"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Role = "admin" | "manager";

const allLinks = [
  { href: "/", label: "Home", icon: "🏠", roles: ["admin", "manager"] as Role[] },
  { href: "/workers", label: "Workers", icon: "👷", roles: ["admin", "manager"] as Role[] },
  { href: "/attendance", label: "Attendance", icon: "📋", roles: ["admin", "manager"] as Role[] },
  { href: "/payroll", label: "Payroll", icon: "💰", roles: ["admin"] as Role[] },
  { href: "/users", label: "Users", icon: "👥", roles: ["admin"] as Role[] },
];

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => setRole(data.role))
      .catch(() => {});
  }, []);

  const links = allLinks.filter((l) => !role || l.roles.includes(role));

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/login");
    router.refresh();
  }

  return (
    <>
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="font-bold text-lg text-blue-600">Attendance Tracker</h1>
          {role && (
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              role === "admin"
                ? "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
                : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
            }`}>
              {role}
            </span>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Logout
        </button>
      </header>

      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-50">
        <div className="flex justify-around py-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 text-xs transition-colors ${
                  active
                    ? "text-blue-600"
                    : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
