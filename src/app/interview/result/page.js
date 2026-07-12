"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const router = useRouter();

  const [result, setResult] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("mockmate_result");

    if (!stored) {
      router.push("/dashboard");
      return;
    }

    setResult(JSON.parse(stored));
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0A0D] text-white">
        Loading Results...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0F0A0D] text-white relative overflow-hidden">

      {/* background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-pink-600 blur-[220px] opacity-15" />
      </div>


      <div className="relative max-w-5xl mx-auto py-12 px-6">


        <div className="text-center mb-12">

          <h1 className="text-4xl font-bold">
            Interview Evaluation
          </h1>

          <p className="text-gray-400 mt-3">
            Review your performance and identify areas for improvement.
          </p>

        </div>


        {/* Scores */}

        <div className="grid md:grid-cols-4 gap-5">

          <ScoreCard
            title="Overall"
            score={result.overallScore}
          />

          <ScoreCard
            title="Technical"
            score={result.technicalScore}
          />

          <ScoreCard
            title="Communication"
            score={result.communicationScore}
          />

          <ScoreCard
            title="Confidence"
            score={result.confidenceScore}
          />

        </div>


        <Section title="Strengths">

          <ul className="space-y-3 text-gray-300">

            {result.strengths.map((item, index) => (

              <li key={index}>
                <span className="text-pink-400 mr-2">
                  •
                </span>
                {item}
              </li>

            ))}

          </ul>

        </Section>



        <Section title="Areas For Improvement">

          <ul className="space-y-3 text-gray-300">

            {result.weaknesses.map((item, index) => (

              <li key={index}>
                <span className="text-pink-400 mr-2">
                  •
                </span>
                {item}
              </li>

            ))}

          </ul>

        </Section>



        <Section title="Recommended Actions">

          <ul className="space-y-3 text-gray-300">

            {result.suggestions.map((item, index) => (

              <li key={index}>
                <span className="text-pink-400 mr-2">
                  •
                </span>
                {item}
              </li>

            ))}

          </ul>

        </Section>



        <Section title="Final Assessment">

          <p className="leading-8 text-gray-300">
            {result.verdict}
          </p>

        </Section>



        <div className="flex justify-center mt-10">

          <button
            onClick={() => {

              localStorage.removeItem("mockmate_result");

              router.push("/dashboard");

            }}
            className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 transition font-semibold"
          >
            Return To Dashboard
          </button>

        </div>


      </div>

    </main>
  );
}



function ScoreCard({ title, score }) {
  return (
    <div className="bg-[#181118] border border-white/10 rounded-2xl p-6 text-center hover:border-pink-500/40 transition">

      <h3 className="text-gray-400 text-sm">
        {title}
      </h3>

      <h2 className="text-4xl font-bold mt-4 text-pink-400">
        {score}%
      </h2>

    </div>
  );
}



function Section({ title, children }) {
  return (
    <div className="bg-[#181118] border border-white/10 rounded-2xl p-6 mt-8">

      <h2 className="text-xl font-semibold mb-5">
        {title}
      </h2>

      {children}

    </div>
  );
}