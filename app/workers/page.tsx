"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/nav";

interface Worker {
  id: string;
  name: string;
  active: boolean;
  createdAt: string;
}

export default function WorkersPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchWorkers();
  }, []);

  async function fetchWorkers() {
    const res = await fetch("/api/workers");
    const data = await res.json();
    setWorkers(data);
    setLoading(false);
  }

  async function addWorker(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    await fetch("/api/workers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim() }),
    });
    setName("");
    setAdding(false);
    fetchWorkers();
  }

  async function toggleWorker(id: string, active: boolean) {
    await fetch(`/api/workers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !active }),
    });
    fetchWorkers();
  }

  async function deleteWorker(id: string, workerName: string) {
    if (!confirm(`Delete ${workerName}? This will remove all their attendance records.`)) return;
    await fetch(`/api/workers/${id}`, { method: "DELETE" });
    fetchWorkers();
  }

  return (
    <div className="min-h-screen pb-20">
      <Nav />
      <main className="px-4 py-6 max-w-lg mx-auto space-y-6">
        <h2 className="text-2xl font-bold">Workers</h2>

        <form onSubmit={addWorker} className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Worker name"
            className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={adding || !name.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors"
          >
            {adding ? "..." : "Add"}
          </button>
        </form>

        {loading ? (
          <p className="text-gray-500 text-center py-8">Loading...</p>
        ) : workers.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No workers added yet</p>
        ) : (
          <div className="space-y-2">
            {workers.map((w) => (
              <div
                key={w.id}
                className={`flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 ${
                  !w.active ? "opacity-50" : ""
                }`}
              >
                <div>
                  <p className="font-medium">{w.name}</p>
                  <p className="text-xs text-gray-400">
                    {w.active ? "Active" : "Inactive"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleWorker(w.id, w.active)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      w.active
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                        : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                    }`}
                  >
                    {w.active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => deleteWorker(w.id, w.name)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-gray-400 text-center">
          {workers.filter((w) => w.active).length} active / {workers.length} total
        </p>
      </main>
    </div>
  );
}
