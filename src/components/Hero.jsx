"use client";

import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  return (
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

      {/* LEFT CONTENT */}
      <div>

        <div className="inline-flex px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-sm text-pink-300">
          AI-Powered Interview Preparation
        </div>


        <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight text-white">
          Master Your Interviews
          <br />
          with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">
            AI-Powered Feedback
          </span>
        </h1>


        <p className="text-gray-400 mt-6 text-lg leading-relaxed">
          Practice realistic interview scenarios, receive instant AI evaluation,
          and improve your technical and communication skills with every attempt.
        </p>


        <div className="flex gap-4 mt-8">

          <button
            onClick={() => router.push("/register")}
            className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 transition font-semibold text-white"
          >
            Get Started
          </button>


          <button
            onClick={() => router.push("/login")}
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-white"
          >
            Login
          </button>

        </div>


        <p className="text-sm text-gray-500 mt-6">
          Built for developers preparing for real technical interviews
        </p>

      </div>


      {/* RIGHT VISUAL MOCK CARD */}
      <div className="hidden md:block">

        <div className="p-6 rounded-2xl bg-[#181118] border border-white/10 backdrop-blur-xl">

          <p className="text-gray-400 text-sm">
            Interview Analysis Preview
          </p>


          <div className="mt-4 space-y-4">

            <div className="p-4 rounded-xl bg-black/30 border border-white/10 text-gray-200">
              Explain React Virtual DOM optimization
            </div>


            <div className="p-4 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-300">
              Evaluating technical accuracy and clarity...
            </div>


            <div className="text-emerald-400 text-sm">
              Feedback: Strong understanding. Improve reconciliation explanation.
            </div>


          </div>

        </div>

      </div>

    </div>
  );
}