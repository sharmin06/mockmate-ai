"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Registration failed.");
        return;
      }

      router.push("/login");

    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0F0A0D] text-white px-6 relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pink-600 blur-[180px] opacity-20" />
      </div>

      <div className="relative w-full max-w-md">

        <div className="rounded-2xl border border-white/10 bg-[#181118] p-8 shadow-2xl">

          <div className="text-center">
            <h1 className="text-3xl font-bold">
              Create your account
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Start preparing for technical interviews smarter.
            </p>
          </div>

          <form
            onSubmit={handleRegister}
            className="mt-8 space-y-4"
          >

            <div>
              <label className="text-xs text-gray-400">
                Full Name
              </label>

              <input
                required
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400">
                Email
              </label>

              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400">
                Password
              </label>

              <input
                required
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full mt-1 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-500 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-gray-500">

            Already have an account?{" "}

            <button
              onClick={() => router.push("/login")}
              className="text-pink-400 hover:text-pink-300"
            >
              Sign in
            </button>

          </p>

        </div>

      </div>

    </main>
  );
}