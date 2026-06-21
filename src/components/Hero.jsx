"use client";

import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  return (
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

      {/* LEFT CONTENT */}
      <div>

        <div className="inline-flex px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
          ✨ AI Interview Simulation Platform
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
          Master Interviews with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            Real AI Feedback
          </span>
        </h1>

        <p className="text-gray-400 mt-6 text-lg">
          Practice real-world interview scenarios across 10+ roles. Get instant AI evaluation and improve faster.
        </p>

        <div className="flex gap-4 mt-8">

          <button
            onClick={() => router.push("/register")}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition font-semibold"
          >
            Get Started
          </button>

          <button
            onClick={() => router.push("/login")}
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            Login
          </button>

        </div>

        <p className="text-sm text-gray-500 mt-6">
          Used by aspiring developers preparing for top tech companies
        </p>

      </div>

      {/* RIGHT VISUAL MOCK CARD */}
      <div className="hidden md:block">

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">

          <p className="text-gray-400 text-sm">AI Interview Preview</p>

          <div className="mt-4 space-y-4">

            <div className="p-4 rounded-xl bg-black/30 border border-white/10">
              Explain React Virtual DOM optimization
            </div>

            <div className="p-4 rounded-xl bg-blue-600/20 border border-blue-500/30">
              AI is evaluating your answer...
            </div>

            <div className="text-green-400 text-sm">
              Feedback: Good understanding, improve diffing concept.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}