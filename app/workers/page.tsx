"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/nav";

interface Worker {
  id: string;
  name: string;
  phone: string;
  active: boolean;
  createdAt: string;
}

export default function WorkersPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [showModal, setShowModal] = useState(false);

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
      body: JSON.stringify({ name: name.trim(), phone: phone.trim() }),
    });
    setName("");
    setPhone("");
    setAdding(false);
    setShowModal(false);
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
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Workers</h2>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition-colors"
          >
            + Add Worker
          </button>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-sm bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Add Worker</h3>
                <button
                  onClick={() => { setShowModal(false); setName(""); setPhone(""); }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xl"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={addWorker} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Worker name"
                    autoFocus
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={adding || !name.trim()}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors"
                >
                  {adding ? "Adding..." : "Add Worker"}
                </button>
              </form>
            </div>
          </div>
        )}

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
                  {w.phone && (
                    <p className="text-xs text-gray-500 dark:text-gray-400">{w.phone}</p>
                  )}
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
