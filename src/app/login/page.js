"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    // basic frontend validation (no backend change)
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);

      if (!data.success) {
        setError(data.message || "Invalid credentials");
        setLoading(false);
        return;
      }

      localStorage.setItem("mockmate_user", JSON.stringify(data.user));
      localStorage.setItem("mockmate_token", data.token);
      
      router.push("/dashboard");

    } catch (err) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white px-6">

      {/* background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-[-200px] left-1/2 w-[500px] h-[500px] -translate-x-1/2 bg-blue-600 blur-[160px]" />
      </div>

      <div className="relative w-full max-w-md">

        {/* card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">

          {/* header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold">
              Welcome back
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Sign in to continue your AI interview journey
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleLogin} className="mt-8 space-y-4">

            {/* email */}
            <div>
              <label className="text-xs text-gray-400">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />
            </div>

            {/* password */}
            <div>
              <label className="text-xs text-gray-400">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />
            </div>

            {/* error */}
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing you in..." : "Login"}
            </button>
          </form>

          {/* footer */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => router.push("/register")}
              className="text-blue-400 hover:text-blue-300 cursor-pointer"
            >
              Create one
            </span>
          </p>

        </div>
      </div>
    </main>
  );
}