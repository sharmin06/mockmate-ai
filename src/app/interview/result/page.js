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
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Loading Results...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white">

      <div className="max-w-5xl mx-auto py-12 px-6">

        <h1 className="text-4xl font-bold text-center mb-3">
          🎉 Interview Completed
        </h1>

        <p className="text-center text-gray-400 mb-10">
          Here is your AI interview evaluation.
        </p>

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

        {/* Strengths */}

        <Section title="✅ Strengths">

          <ul className="space-y-2">

            {result.strengths.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))}

          </ul>

        </Section>

        {/* Weaknesses */}

        <Section title="❌ Weaknesses">

          <ul className="space-y-2">

            {result.weaknesses.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))}

          </ul>

        </Section>

        {/* Suggestions */}

        <Section title="💡 Suggestions">

          <ul className="space-y-2">

            {result.suggestions.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))}

          </ul>

        </Section>

        {/* Verdict */}

        <Section title="📄 AI Verdict">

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
            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl"
          >
            Go To Dashboard
          </button>

        </div>

      </div>

    </main>
  );
}

function ScoreCard({ title, score }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">

      <h3 className="text-gray-400">
        {title}
      </h3>

      <h2 className="text-4xl font-bold mt-4">
        {score}%
      </h2>

    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mt-8">

      <h2 className="text-2xl font-semibold mb-4">
        {title}
      </h2>

      {children}

    </div>
  );
}