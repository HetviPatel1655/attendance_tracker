"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/nav";

interface Worker {
  id: string;
  name: string;
  phone: string;
}

interface AttendanceRecord {
  workerId: string;
  status: string;
  overtime: boolean;
}

export default function AttendancePage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [attendance, setAttendance] = useState<Record<string, string>>({});
  const [overtime, setOvertime] = useState<Record<string, boolean>>({});
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!date) {
      setDate(new Date().toISOString().split("T")[0]);
      return;
    }
    fetchData();
  }, [date]);

  async function fetchData() {
    setLoading(true);
    setSaved(false);
    const [workersRes, attendanceRes] = await Promise.all([
      fetch("/api/workers"),
      fetch(`/api/attendance?date=${date}`),
    ]);
    const workersData = await workersRes.json();
    const attendanceData: AttendanceRecord[] = await attendanceRes.json();

    setWorkers(workersData.filter((w: Worker & { active: boolean }) => w.active));

    const statusMap: Record<string, string> = {};
    const otMap: Record<string, boolean> = {};
    attendanceData.forEach((a) => {
      statusMap[a.workerId] = a.status;
      if (a.overtime) otMap[a.workerId] = true;
    });
    setAttendance(statusMap);
    setOvertime(otMap);
    setLoading(false);
  }

  function setStatus(workerId: string, status: string) {
    setAttendance((prev) => {
      const current = prev[workerId];
      if (current === status) {
        const next = { ...prev };
        delete next[workerId];
        setOvertime((ot) => { const n = { ...ot }; delete n[workerId]; return n; });
        return next;
      }
      return { ...prev, [workerId]: status };
    });
    if (status === "absent") {
      setOvertime((ot) => { const n = { ...ot }; delete n[workerId]; return n; });
    }
    setSaved(false);
  }

  function toggleOvertime(workerId: string) {
    setOvertime((prev) => {
      if (prev[workerId]) {
        const next = { ...prev };
        delete next[workerId];
        return next;
      }
      return { ...prev, [workerId]: true };
    });
    setSaved(false);
  }

  function markAllPresent() {
    const map: Record<string, string> = {};
    workers.forEach((w) => {
      map[w.id] = "present";
    });
    setAttendance(map);
    setSaved(false);
  }

  async function saveAttendance() {
    setSaving(true);
    await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, records: attendance, overtime }),
    });
    setSaving(false);
    setSaved(true);
  }

  const presentCount = Object.values(attendance).filter((s) => s === "present").length;
  const halfDayCount = Object.values(attendance).filter((s) => s === "half-day").length;
  const absentCount = workers.length - presentCount - halfDayCount;
  const otCount = Object.values(overtime).filter(Boolean).length;

  return (
    <div className="min-h-screen pb-20">
      <Nav />
      <main className="px-4 py-6 max-w-lg mx-auto space-y-4">
        <h2 className="text-2xl font-bold">Attendance</h2>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg">
            P: {presentCount}
          </span>
          <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 rounded-lg">
            H: {halfDayCount}
          </span>
          <span className="px-2 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg">
            A: {absentCount}
          </span>
          {otCount > 0 && (
            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg">
              OT: {otCount}
            </span>
          )}
          <button
            onClick={markAllPresent}
            className="ml-auto px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg font-medium"
          >
            All Present
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500 text-center py-8">Loading...</p>
        ) : workers.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No active workers. Add workers first.</p>
        ) : (
          <div className="space-y-2">
            {workers.map((w) => {
              const status = attendance[w.id];
              const isOt = overtime[w.id];
              const showOt = status === "present" || status === "half-day";
              return (
                <div
                  key={w.id}
                  className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="min-w-0">
                      <span className="font-medium text-sm">{w.name}</span>
                      {w.phone && (
                        <p className="text-xs text-gray-400">{w.phone}</p>
                      )}
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      {(["present", "half-day", "absent"] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => setStatus(w.id, s)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                            status === s
                              ? s === "present"
                                ? "bg-green-600 text-white"
                                : s === "half-day"
                                ? "bg-yellow-500 text-white"
                                : "bg-red-600 text-white"
                              : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                          }`}
                        >
                          {s === "present" ? "P" : s === "half-day" ? "H" : "A"}
                        </button>
                      ))}
                    </div>
                  </div>
                  {showOt && (
                    <div className="mt-2 flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                      <span className="text-xs text-gray-500">Overtime (counts as +1 day)</span>
                      <button
                        onClick={() => toggleOvertime(w.id)}
                        className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                          isOt
                            ? "bg-purple-600 text-white"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                        }`}
                      >
                        OT
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {workers.length > 0 && (
          <button
            onClick={saveAttendance}
            disabled={saving}
            className={`w-full py-3 font-medium rounded-xl transition-colors ${
              saved
                ? "bg-green-600 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {saving ? "Saving..." : saved ? "Saved!" : "Save Attendance"}
          </button>
        )}
      </main>
    </div>
  );
}
