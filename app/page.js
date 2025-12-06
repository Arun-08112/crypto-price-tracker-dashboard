"use client";
import { useState } from "react";
import { BACKEND_URL } from "../app/lib/config";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // if you need cookies later
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Invalid credentials");
        return;
      }

      // Save JWT Token Before 2FA
      localStorage.setItem("token", data.token);

      // If backend says 2FA is required → redirect to 2FA page
      if (data && data["2fa_required"]) {
        router.push("/2fa");
        return;
      }

      // If no 2FA → directly to dashboard
      router.push("/dashboard");
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-full max-w-sm bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

        <input
          className="w-full p-3 rounded mb-3 bg-gray-700 outline-none"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-3 rounded mb-3 bg-gray-700 outline-none"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
