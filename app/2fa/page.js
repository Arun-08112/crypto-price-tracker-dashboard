"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BACKEND_URL } from "@/app/lib/config";

export default function TwoFA() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleVerify = async () => {
    setError("");
    if (code.length !== 6) {
      setError("Please enter a 6-digit code");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${BACKEND_URL}/auth/2fa-verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid code");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      setError("Something went wrong, try again");
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[var(--bg)] transition-all">
      <div className="w-full max-w-sm bg-[var(--card)] p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center text-[var(--heading)]">
          2FA Verification
        </h2>

        <input
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          className="w-full text-center p-3 tracking-widest text-2xl rounded bg-[var(--bg)] border border-[var(--heading)] text-[var(--heading)] outline-none"
          placeholder="------"
        />

        {error && (
          <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
        )}

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full mt-4 bg-green-600 hover:bg-green-700 p-3 rounded transition text-white disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>
      </div>
    </div>
  );
}
