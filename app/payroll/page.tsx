"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/nav";

interface PayrollEntry {
  workerId: string;
  workerName: string;
  presentDays: number;
  halfDays: number;
  overtimeDays: number;
  totalDays: number;
  ratePerDay: number;
  totalPay: number;
}

export default function PayrollPage() {
  const [entries, setEntries] = useState<PayrollEntry[]>([]);
  const [month, setMonth] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!month) {
      const d = new Date();
      setMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
      return;
    }
    fetchPayroll();
  }, [month]);

  async function fetchPayroll() {
    setLoading(true);
    setSaved(false);
    const [year, m] = month.split("-").map(Number);
    const res = await fetch(`/api/payroll?month=${m}&year=${year}`);
    const data = await res.json();
    setEntries(data);
    setLoading(false);
  }

  function updateRate(workerId: string, rate: number) {
    setEntries((prev) =>
      prev.map((e) =>
        e.workerId === workerId
          ? { ...e, ratePerDay: rate, totalPay: e.totalDays * rate }
          : e
      )
    );
    setSaved(false);
  }

  async function savePayroll() {
    setSaving(true);
    const [year, m] = month.split("-").map(Number);
    await fetch("/api/payroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        month: m,
        year,
        entries: entries.map((e) => ({
          workerId: e.workerId,
          ratePerDay: e.ratePerDay,
          totalDays: e.totalDays,
          totalPay: e.totalPay,
        })),
      }),
    });
    setSaving(false);
    setSaved(true);
  }

  const totalPayAll = entries.reduce((sum, e) => sum + e.totalPay, 0);

  return (
    <div className="min-h-screen pb-20">
      <Nav />
      <main className="px-4 py-6 max-w-lg mx-auto space-y-4">
        <h2 className="text-2xl font-bold">Payroll</h2>

        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {loading ? (
          <p className="text-gray-500 text-center py-8">Loading...</p>
        ) : entries.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No attendance records for this month
          </p>
        ) : (
          <>
            <div className="space-y-3">
              {entries.map((e) => (
                <div
                  key={e.workerId}
                  className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 space-y-3 overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold truncate min-w-0">{e.workerName}</span>
                    <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
                      {e.presentDays}P + {e.halfDays}H{e.overtimeDays > 0 ? ` + ${e.overtimeDays}OT` : ""} = {e.totalDays}d
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-500 whitespace-nowrap shrink-0">
                      Rate/day:
                    </label>
                    <input
                      type="number"
                      value={e.ratePerDay || ""}
                      onChange={(ev) =>
                        updateRate(e.workerId, Number(ev.target.value))
                      }
                      placeholder="0"
                      className="min-w-0 flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-sm text-gray-500">Total Pay</span>
                    <span className="text-lg font-bold text-green-600">
                      ₹{e.totalPay.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-xl border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Grand Total</span>
                <span className="text-xl font-bold text-blue-600">
                  ₹{totalPayAll.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              onClick={savePayroll}
              disabled={saving}
              className={`w-full py-3 font-medium rounded-xl transition-colors ${
                saved
                  ? "bg-green-600 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {saving ? "Saving..." : saved ? "Saved!" : "Save Payroll"}
            </button>
          </>
        )}
      </main>
    </div>
  );
}
