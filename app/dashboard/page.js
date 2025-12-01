"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import CoinTable from "@/components/CoinTable";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/");
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-all">
      <Navbar />
      <div className="flex">
        <main className="p-6 w-full">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--heading)]">
            Crypto Price Tracker Dashboard
          </h2>
          <CoinTable />
        </main>
      </div>
    </div>
  );
}
