"use client";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-full max-w-sm bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>
        <input
          className="w-full p-3 rounded mb-3 bg-gray-700 outline-none"
          type="email"
          placeholder="Email"
        />
        <input
          className="w-full p-3 rounded mb-3 bg-gray-700 outline-none"
          type="password"
          placeholder="Password"
        />
        <Link href="/dashboard">
          <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded">
            Login
          </button>
        </Link>
      </div>
    </div>
  );
}
