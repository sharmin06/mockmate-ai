"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/* -----------------------------
   ROLE QUESTION BANK (10+ roles)
------------------------------ */
const QUESTION_BANK = {
  "Frontend Developer": [
    "Explain how the virtual DOM works in React.",
    "What is the difference between useEffect and useLayoutEffect?",
    "Build a responsive navbar using CSS Flexbox.",
    "Coding: Implement a debounce function in JavaScript."
  ],

  "Backend Developer": [
    "What is REST API and how does it work?",
    "Explain middleware in Node.js.",
    "How does database indexing improve performance?",
    "Coding: Write an API endpoint to fetch user data."
  ],

  "Full Stack Developer": [
    "Explain MERN stack architecture.",
    "How does frontend communicate with backend?",
    "How do you handle authentication in full-stack apps?",
    "Coding: Build a simple CRUD API structure."
  ],

  "React Developer": [
    "What is reconciliation in React?",
    "Explain React hooks with examples.",
    "What are controlled vs uncontrolled components?",
    "Coding: Build a counter using useState."
  ],

  "Node.js Developer": [
    "What is the event loop in Node.js?",
    "Difference between synchronous and asynchronous code?",
    "How does Express middleware chain work?",
    "Coding: Create a simple Express server."
  ],

  "JavaScript Developer": [
    "Explain closures in JavaScript.",
    "Difference between var, let, const?",
    "What is event delegation?",
    "Coding: Reverse a string without built-in functions."
  ],

  "Python Developer": [
    "What are Python decorators?",
    "Difference between list and tuple?",
    "Explain Python memory management.",
    "Coding: Write a function to check palindrome."
  ],

  "Java Developer": [
    "What is JVM and how does it work?",
    "Difference between interface and abstract class?",
    "Explain multithreading in Java.",
    "Coding: Reverse a linked list (conceptual)."
  ],

  "AI/ML Engineer": [
    "What is overfitting in ML?",
    "Difference between supervised and unsupervised learning?",
    "What is gradient descent?",
    "Coding: Simple linear regression concept explanation."
  ],

  "Data Analyst": [
    "What is data cleaning?",
    "Difference between correlation and causation?",
    "What is normalization in databases?",
    "Coding: SQL query to find second highest salary."
  ],

  "DevOps Engineer": [
    "What is CI/CD pipeline?",
    "Difference between Docker and Kubernetes?",
    "What is infrastructure as code?",
    "Coding: Explain a basic deployment pipeline."
  ]
};

export default function InterviewPage() {
  const router = useRouter();

  const roles = Object.keys(QUESTION_BANK);

  const [role, setRole] = useState("Frontend Developer");
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  /* Initialize first question */
  useEffect(() => {
    setMessages([
      {
        role: "ai",
        text: `Great! You selected ${role}.\n\nLet's begin:\n\n👉 ${QUESTION_BANK[role][0]}`
      }
    ]);
  }, [role]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const updatedMessages = [
      ...messages,
      { role: "user", text: input }
    ];

    const nextStep = step + 1;

    let nextAIMessage = "Interview completed. Great job!";

    if (QUESTION_BANK[role][nextStep]) {
      nextAIMessage = QUESTION_BANK[role][nextStep];
    }

    setMessages([
      ...updatedMessages,
      { role: "ai", text: `👉 ${nextAIMessage}` }
    ]);

    setStep(nextStep);
    setInput("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white flex flex-col">

      {/* HEADER */}
      <div className="border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="font-semibold">
            AI Mock Interview
          </h1>

          <button
            onClick={() => router.push("/dashboard")}
            className="text-sm text-gray-400 hover:text-white"
          >
            Exit
          </button>

        </div>
      </div>

      {/* ROLE SELECTOR */}
      <div className="max-w-3xl mx-auto px-6 mt-6">
        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setStep(0);
          }}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white"
        >
          {roles.map((r) => (
            <option key={r} value={r} className="text-black">
              {r}
            </option>
          ))}
        </select>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-3xl mx-auto space-y-5">

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-5 py-4 rounded-2xl max-w-[80%] whitespace-pre-wrap text-sm ${
                  msg.role === "user"
                    ? "bg-blue-600"
                    : "bg-white/5 border border-white/10 text-gray-200"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* INPUT */}
      <div className="border-t border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="max-w-3xl mx-auto px-6 py-4 flex gap-3">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button
            onClick={sendMessage}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition"
          >
            Send
          </button>

        </div>
      </div>

    </main>
  );
}