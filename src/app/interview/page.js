"use client";

import { useState } from "react";

export default function InterviewPage() {

  const interviewQuestions = {
    frontend: [
      "Explain the difference between Server Components and Client Components in Next.js.",
      "How does React Virtual DOM work?",
      "What is hydration in React?",
      "How would you optimize a slow React application?",
      "Explain useEffect and common mistakes developers make."
    ],

    backend: [
      "What is REST API?",
      "Difference between SQL and NoSQL?",
      "What is JWT authentication?",
      "Explain database indexing.",
      "How would you scale a backend system?"
    ],

    ai: [
      "What is Machine Learning?",
      "Difference between AI, ML and Deep Learning?",
      "What is overfitting?",
      "Explain supervised learning.",
      "What are transformers in AI?"
    ]
  };

  const [role, setRole] = useState("frontend");
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const questions = interviewQuestions[role];

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">

      <div className="max-w-4xl mx-auto px-8 py-12">

        <h1 className="text-5xl font-bold mb-8">
          Mock Interview Session
        </h1>

        {/* Role Selector */}

        <div className="mb-8">

          <label className="block text-gray-400 mb-2">
            Select Role
          </label>

          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setCurrentQuestion(0);
            }}
            className="bg-gray-900 border border-gray-700 rounded-xl p-3 w-full"
          >
            <option value="frontend">
              Frontend Developer
            </option>

            <option value="backend">
              Backend Developer
            </option>

            <option value="ai">
              AI Engineer
            </option>
          </select>

        </div>

        {/* Progress */}

        <div className="mb-8">

          <div className="flex justify-between mb-2">

            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span>
              {Math.round(
                ((currentQuestion + 1) / questions.length) * 100
              )}
              %
            </span>

          </div>

          <div className="bg-gray-700 h-3 rounded-full">

            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
              style={{
                width: `${
                  ((currentQuestion + 1) / questions.length) * 100
                }%`,
              }}
            ></div>

          </div>

        </div>

        {/* Question Card */}

        <div className="border border-gray-800 rounded-3xl p-8 mb-8">

          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400">
            {role === "frontend"
              ? "Frontend Developer"
              : role === "backend"
              ? "Backend Developer"
              : "AI Engineer"}
          </div>

          <h2 className="text-2xl leading-relaxed">
            {questions[currentQuestion]}
          </h2>

        </div>

        {/* Answer Box */}

        <textarea
          rows="8"
          placeholder="Type your answer here..."
          className="w-full bg-gray-900 border border-gray-700 rounded-2xl p-4 mb-8"
        />

        {/* Navigation */}

        <div className="flex justify-between">

          <button
            onClick={previousQuestion}
            className="border border-gray-700 px-6 py-3 rounded-xl"
          >
            Previous
          </button>

          <button
            onClick={nextQuestion}
            className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
          >
            Next Question
          </button>

        </div>

      </div>

    </main>
  );
}