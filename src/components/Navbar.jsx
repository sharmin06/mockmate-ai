"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50">

      <div className="backdrop-blur-xl bg-[#0F0A0D]/80 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div
            onClick={() => router.push("/")}
            className="font-bold text-lg cursor-pointer"
          >
            MockMate <span className="text-pink-400">AI</span>
          </div>


          <nav className="hidden md:flex gap-8 text-sm text-gray-300">

            <button className="hover:text-pink-400 transition">
              Features
            </button>

            <button
              onClick={() => router.push("/dashboard")}
              className="hover:text-pink-400 transition"
            >
              Dashboard
            </button>

            <button
              onClick={() => router.push("/interview")}
              className="hover:text-pink-400 transition"
            >
              Interview
            </button>

          </nav>


          <div className="flex gap-3">

            <button
              onClick={() => router.push("/login")}
              className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10"
            >
              Login
            </button>


            <button
              onClick={() => router.push("/register")}
              className="px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-500"
            >
              Get Started
            </button>

          </div>

        </div>

      </div>

    </header>
  );
}