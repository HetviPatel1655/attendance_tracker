import { prisma } from "@/lib/db";
import Nav from "@/components/nav";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalWorkers = await prisma.worker.count({ where: { active: true } });
  const todayAttendance = await prisma.attendance.count({
    where: { date: today, status: "present" },
  });
  const todayHalfDay = await prisma.attendance.count({
    where: { date: today, status: "half-day" },
  });

  const formatted = today.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen pb-20">
      <Nav />
      <main className="px-4 py-6 max-w-lg mx-auto space-y-6">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{formatted}</p>
          <h2 className="text-2xl font-bold mt-1">Dashboard</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <StatCard label="Total Workers" value={totalWorkers} color="blue" />
          <StatCard label="Present Today" value={todayAttendance} color="green" />
          <StatCard label="Half Day" value={todayHalfDay} color="yellow" />
          <StatCard
            label="Absent Today"
            value={Math.max(0, totalWorkers - todayAttendance - todayHalfDay)}
            color="red"
          />
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700 dark:text-gray-300">Quick Actions</h3>
          <Link
            href="/attendance"
            className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl text-center transition-colors"
          >
            Mark Today&apos;s Attendance
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/workers"
              className="block py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Manage Workers
            </Link>
            <Link
              href="/payroll"
              className="block py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              View Payroll
            </Link>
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
