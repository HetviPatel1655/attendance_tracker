"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/nav";
import Link from "next/link";

type Role = "admin" | "manager";

interface Stats {
  totalWorkers: number;
  todayPresent: number;
  todayHalfDay: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [dateStr, setDateStr] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [orgName, setOrgName] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    setDateStr(
      new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((data) => {
        setStats(data);
        if (data.user) {
          setRole(data.user.role);
          setOrgName(data.user.orgName || "");
          setUserName(data.user.name || "");
        }
      })
      .catch(() => {});
  }, []);

  const absent = stats
    ? Math.max(0, stats.totalWorkers - stats.todayPresent - stats.todayHalfDay)
    : 0;

  return (
    <div className="min-h-screen pb-20">
      <Nav />
      <main className="px-4 py-6 max-w-lg mx-auto space-y-6">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{dateStr}</p>
          <h2 className="text-2xl font-bold mt-1">
            {userName ? `Welcome, ${userName}` : "Dashboard"}
          </h2>
          {orgName && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{orgName}</p>
          )}
        </div>

        {stats ? (
          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Total Workers" value={stats.totalWorkers} color="blue" />
            <StatCard label="Present Today" value={stats.todayPresent} color="green" />
            <StatCard label="Half Day" value={stats.todayHalfDay} color="yellow" />
            <StatCard label="Absent Today" value={absent} color="red" />
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">Loading...</p>
        )}

        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700 dark:text-gray-300">Quick Actions</h3>
          <Link
            href="/attendance"
            className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl text-center transition-colors"
          >
            Mark Today&apos;s Attendance
          </Link>
          <div className={`grid ${role === "admin" ? "grid-cols-2" : ""} gap-3`}>
            <Link
              href="/workers"
              className="block py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Manage Workers
            </Link>
            {role === "admin" && (
              <Link
                href="/payroll"
                className="block py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                View Payroll
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
    green: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
    yellow: "bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800",
    red: "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800",
  };

  return (
    <div className={`rounded-xl border p-4 ${colors[color]}`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
    </div>
  );
}
