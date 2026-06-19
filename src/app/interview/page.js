"use client";

import { useState } from "react";

export default function InterviewPage() {
  const [role, setRole] = useState("Frontend Developer");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");

  const questions = {
    "Frontend Developer": [
      "Tell me about yourself.",
      "Why do you want to become a Frontend Developer?",
      "Explain var, let and const.",
      "How does Virtual DOM work in React?",
      "Difference between useState and useEffect.",
      "Explain event bubbling and event capturing.",
      "Coding Question: Reverse a string.",
      "Coding Question: Find the second largest element in an array.",
      "How would you optimize a React application?",
      "Tell me about a challenging project you worked on."
    ],

    "Backend Developer": [
      "Tell me about yourself.",
      "Why Backend Development?",
      "Difference between SQL and NoSQL.",
      "Explain REST API and HTTP methods.",
      "What is middleware?",
      "Explain JWT authentication.",
      "Coding Question: Find factorial of a number.",
      "Coding Question: Find the largest element in an array.",
      "How would you design a URL shortener?",
      "How would you scale a server receiving 1M requests/minute?"
    ],

    "AI Engineer": [
      "Tell me about yourself.",
      "Why are you interested in AI?",
      "Explain supervised and unsupervised learning.",
      "What is overfitting?",
      "Explain gradient descent.",
      "Difference between CNN and RNN.",
      "Coding Question: Reverse a list in Python.",
      "Coding Question: Find duplicate elements in an array.",
      "Explain bias-variance tradeoff.",
      "Describe an AI project you have built."
    ]
  };

  const handleNext = () => {
    if (currentQuestion < questions[role].length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer("");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswer("");
    }
  };

  const handleSubmitInterview = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const response = await fetch("/api/interview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_id: user.id,
        role,
        score: 85,
        feedback: "Strong communication skills"
      })
    });

    const data = await response.json();

    alert(data.message);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-4xl w-full border border-gray-800 rounded-3xl p-10">

        <h1 className="text-4xl font-bold mb-8">
          Mock Interview
        </h1>

        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setCurrentQuestion(0);
          }}
          className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 mb-8"
        >
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>AI Engineer</option>
        </select>

        <div className="flex justify-between mb-4">
          <p className="text-gray-400">
            Question {currentQuestion + 1}/10
          </p>

          <div className="w-1/2 bg-gray-800 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full"
              style={{
                width: `${((currentQuestion + 1) / 10) * 100}%`
              }}
            />
          </div>
        </div>

        <div className="border border-gray-800 rounded-2xl p-8 mb-8">

          <h2 className="text-2xl font-semibold mb-6">
            {questions[role][currentQuestion]}
          </h2>

          <textarea
            rows="6"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 outline-none"
          />

        </div>

        <div className="flex gap-4">

          <button
            onClick={handlePrevious}
            className="bg-gray-800 px-6 py-3 rounded-xl"
          >
            Previous
          </button>

          <button
            onClick={handleNext}
            className="bg-purple-600 px-6 py-3 rounded-xl"
          >
            Next
          </button>

          {currentQuestion === 9 && (
            <button
              onClick={handleSubmitInterview}
              className="bg-green-600 px-6 py-3 rounded-xl"
            >
              Submit Interview
            </button>
          )}

        </div>

      </div>
    </main>
  );
}