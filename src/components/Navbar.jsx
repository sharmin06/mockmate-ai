"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50">
      
      {/* glass background layer */}
      <div className="backdrop-blur-xl bg-black/40 border-b border-white/10">
        
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* LOGO */}
          <div
            onClick={() => router.push("/")}
            className="font-bold text-lg cursor-pointer tracking-tight"
          >
            MockMate <span className="text-blue-400">AI</span>
          </div>

          {/* CENTER NAV */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <button
              onClick={() => {
                const el = document.getElementById("features");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-white transition"
            >
              Features
            </button>

            <button
              onClick={() => router.push("/dashboard")}
              className="hover:text-white transition"
            >
              Dashboard
            </button>

            <button
              onClick={() => router.push("/interview")}
              className="hover:text-white transition"
            >
              Interview
            </button>
          </nav>

          {/* RIGHT CTA */}
          <div className="flex items-center gap-3">

            <button
              onClick={() => router.push("/login")}
              className="text-sm px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/register")}
              className="text-sm px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition font-medium"
            >
              Get Started
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}