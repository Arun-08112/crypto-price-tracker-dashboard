"use client";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[var(--bg)] text-[var(--heading)] border-r border-[var(--card)] p-5 shadow-md transition-all">
      <h2 className="text-xl font-bold mb-6">Crypto Dashboard</h2>

      <nav className="space-y-4 font-medium">
        <Link
          href="/dashboard"
          className="block px-2 py-1 rounded hover:bg-[var(--card)] hover:opacity-80 transition"
        >
          Dashboard
        </Link>

        <Link
          href="/watchlist"
          className="block px-2 py-1 rounded hover:bg-[var(--card)] hover:opacity-80 transition"
        >
          Watchlist
        </Link>
      </nav>
    </aside>
  );
}
