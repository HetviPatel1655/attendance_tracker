"use client";

import { useState, useEffect, useRef } from "react";
import Nav from "@/components/nav";

interface OrgSettings {
  id: string;
  name: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
}

export default function SettingsPage() {
  const [org, setOrg] = useState<OrgSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setOrg(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 512 * 1024) {
      setError("Logo must be under 512KB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (org && typeof reader.result === "string") {
        setOrg({ ...org, logo: reader.result });
        setSaved(false);
        setError("");
      }
    };
    reader.readAsDataURL(file);
  }

  function removeLogo() {
    if (org) {
      setOrg({ ...org, logo: "" });
      setSaved(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!org) return;
    setSaving(true);
    setError("");
    setSaved(false);

    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: org.name,
        logo: org.logo,
        address: org.address,
        phone: org.phone,
        email: org.email,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setOrg(data);
      setSaved(true);
    } else {
      const data = await res.json();
      setError(data.error || "Failed to save");
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen pb-20">
        <Nav />
        <main className="px-4 py-6 max-w-lg mx-auto">
          <p className="text-gray-500 text-center py-8">Loading...</p>
        </main>
      </div>
    );
  }

  if (!org) {
    return (
      <div className="min-h-screen pb-20">
        <Nav />
        <main className="px-4 py-6 max-w-lg mx-auto">
          <p className="text-red-500 text-center py-8">Failed to load settings</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <Nav />
      <main className="px-4 py-6 max-w-lg mx-auto space-y-6">
        <h2 className="text-2xl font-bold">Organization Settings</h2>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Logo */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Logo
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-800 shrink-0">
                {org.logo ? (
                  <img
                    src={org.logo}
                    alt="Organization logo"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-3xl text-gray-300 dark:text-gray-600">🏢</span>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  {org.logo ? "Change Logo" : "Upload Logo"}
                </button>
                {org.logo && (
                  <button
                    type="button"
                    onClick={removeLogo}
                    className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                  >
                    Remove
                  </button>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <p className="text-xs text-gray-400">PNG, JPG up to 512KB</p>
              </div>
            </div>
          </div>

          {/* Organization Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Organization Name
            </label>
            <input
              type="text"
              value={org.name}
              onChange={(e) => { setOrg({ ...org, name: e.target.value }); setSaved(false); }}
              placeholder="Organization name"
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={org.email}
              onChange={(e) => { setOrg({ ...org, email: e.target.value }); setSaved(false); }}
              placeholder="contact@organization.com"
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={org.phone}
              onChange={(e) => { setOrg({ ...org, phone: e.target.value }); setSaved(false); }}
              placeholder="e.g. 9876543210"
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Address
            </label>
            <textarea
              value={org.address}
              onChange={(e) => { setOrg({ ...org, address: e.target.value }); setSaved(false); }}
              placeholder="Organization address"
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={saving || !org.name.trim()}
            className={`w-full py-3 font-medium rounded-xl transition-colors ${
              saved
                ? "bg-green-600 text-white"
                : "bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white"
            }`}
          >
            {saving ? "Saving..." : saved ? "Saved!" : "Save Settings"}
          </button>
        </form>
      </main>
    </div>
  );
}
