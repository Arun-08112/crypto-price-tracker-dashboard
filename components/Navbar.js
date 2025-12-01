"use client";
import { useState, useRef, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setOpen(false); 
    router.push("/login"); 
  };

  return (
    <header className="w-full bg-[var(--card)] text-[var(--heading)] px-6 py-4 flex items-center justify-between shadow-md transition-all relative">
      {" "}
      <Link href="/dashboard">
        {" "}
        <h1 className="text-2xl font-bold tracking-wide hover:opacity-80 transition">
          Crypto Tracker{" "}
        </h1>{" "}
      </Link>
      <div className="flex items-center gap-4">
        <ThemeToggle />

        <div className="relative" ref={dropdownRef}>
          <img
            src="https://i.pravatar.cc/60"
            alt="user"
            className="w-10 h-10 rounded-full cursor-pointer"
            onClick={() => setOpen(!open)}
          />

          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-[var(--card)] shadow-lg rounded-lg p-3 z-50 border border-gray-500/20">
              <div className="flex items-center gap-3 border-b py-2 mb-2">
                <img
                  src="https://i.pravatar.cc/60"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <strong className="text-sm">Admin</strong>
                  <p className="text-xs opacity-60">Testing</p>
                </div>
              </div>

              <button
                className="w-full mt-2 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
