
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function InterviewPage() {
  const router = useRouter();

  const roles = [
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Java Developer",
    "Python Developer",
    "Data Analyst",
    "AI/ML Engineer",
    "JavaScript Developer",
    "DevOps Engineer",
    "Node.js Developer",
    "React Developer",
    "Cloud Engineer",
    "Mobile App Developer",
    "Database Administrator",
    "Cybersecurity Specialist",
    "UI/UX Designer",
  ];

  const [screen, setScreen] = useState("setup");
  const [role, setRole] = useState("Frontend Developer");
  const [difficulty, setDifficulty] = useState("Medium");

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  const [seconds, setSeconds] = useState(0);

  const [loadingInterview, setLoadingInterview] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [submittingAnswer, setSubmittingAnswer] = useState(false);

  const [error, setError] = useState("");

  // Interview timer
  useEffect(() => {
    if (screen !== "interview") return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [screen]);

  // Generate interview questions
  const generateInterview = async () => {
    setError("");
    setLoadingInterview(true);

    try {
      const res = await fetch("/api/generate-interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role,
          difficulty,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(
          data.message || "Unable to generate interview questions."
        );
      }

      if (
        !Array.isArray(data.questions) ||
        data.questions.length !== 10 ||
        !data.questions.every(
          (item) =>
            item &&
            typeof item.question === "string" &&
            item.question.trim().length > 0
        )
      ) {
        throw new Error(
          "The AI returned an invalid question set. Please try again."
        );
      }

      setQuestions(data.questions);
      setCurrentQuestion(0);
      setAnswers([]);
      setAnswer("");
      setSeconds(0);

      // Open the interview only after questions are ready
      setScreen("interview");
    } catch (err) {
      console.error("Interview generation error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoadingInterview(false);
    }
  };

  const formatTime = () => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${mins}:${secs}`;
  };

  // Submit current answer and move forward
  const handleNext = async () => {
    if (
      submittingAnswer ||
      evaluating ||
      !answer.trim() ||
      !questions[currentQuestion]
    ) {
      return;
    }

    setError("");
    setSubmittingAnswer(true);

    const updatedAnswers = [
      ...answers,
      {
        question: questions[currentQuestion].question,
        answer: answer.trim(),
      },
    ];

    const isLastQuestion =
      currentQuestion === questions.length - 1;

    // For questions 1–9, save the answer and move forward
    if (!isLastQuestion) {
      setAnswers(updatedAnswers);
      setAnswer("");
      setCurrentQuestion((prev) => prev + 1);
      setSubmittingAnswer(false);
      return;
    }

    // Evaluate after the final answer
    setEvaluating(true);

    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role,
          difficulty,
          answers: updatedAnswers,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success || !data.result) {
        throw new Error(
          data.message || "Unable to evaluate your interview."
        );
      }

      // Save feedback for the Results page
      localStorage.setItem(
        "mockmate_result",
        JSON.stringify(data.result)
      );

      // Navigate to Results
      router.push("/interview/result");
    } catch (err) {
      console.error("Interview evaluation error:", err);

      setError(
        err.message ||
          "Evaluation failed. Please try submitting again."
      );
    } finally {
      setEvaluating(false);
      setSubmittingAnswer(false);
    }
  };

  // Setup screen
  if (screen === "setup") {
    return (
      <main className="min-h-screen bg-[#0F0A0D] text-white flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-200px] left-1/2 w-[500px] h-[500px] -translate-x-1/2 bg-pink-600 blur-[180px] opacity-20" />
        </div>

        <div className="relative w-full max-w-xl bg-[#181118] border border-white/10 rounded-3xl p-10">
          <h1 className="text-4xl font-bold text-center mb-3">
            Mock Interview Setup
          </h1>

          <p className="text-center text-gray-400 mb-10">
            Choose your role and difficulty to begin your practice session.
          </p>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm text-gray-400">
                Select Role
              </p>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={loadingInterview}
                className="w-full bg-[#181118] text-white border border-white/10 rounded-xl p-4 outline-none focus:border-pink-500"
              >
                {roles.map((r) => (
                  <option
                    key={r}
                    value={r}
                    className="bg-[#181118] text-white"
                  >
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-400">
                Difficulty
              </p>

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                disabled={loadingInterview}
                className="w-full bg-[#181118] text-white border border-white/10 rounded-xl p-4 outline-none focus:border-pink-500"
              >
                <option
                  value="Easy"
                  className="bg-[#181118] text-white"
                >
                  Easy
                </option>

                <option
                  value="Medium"
                  className="bg-[#181118] text-white"
                >
                  Medium
                </option>

                <option
                  value="Hard"
                  className="bg-[#181118] text-white"
                >
                  Hard
                </option>
              </select>
            </div>

            {error && (
              <div
                role="alert"
                className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-4 text-sm"
              >
                {error}
              </div>
            )}

            <button
              onClick={generateInterview}
              disabled={loadingInterview}
              className="w-full py-4 rounded-2xl bg-pink-600 hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
            >
              {loadingInterview
                ? "Generating Questions..."
                : "Start Interview"}
            </button>

            {loadingInterview && (
              <p className="text-center text-sm text-gray-400">
                Preparing your interview questions... Please wait.
              </p>
            )}
          </div>
        </div>
      </main>
    );
  }

  // Evaluation screen
  if (evaluating) {
    return (
      <main className="min-h-screen bg-[#0F0A0D] flex items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-200px] left-1/2 w-[500px] h-[500px] -translate-x-1/2 bg-pink-600 blur-[180px] opacity-20" />
        </div>

        <div className="relative text-center px-6">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-pink-500 mx-auto" />

          <h1 className="text-3xl font-bold mt-8">
            Evaluating Your Interview
          </h1>

          <p className="text-gray-400 mt-4">
            Analyzing your responses and generating performance insights.
          </p>
        </div>
      </main>
    );
  }

  // Interview screen
  if (screen === "interview") {
    const totalQuestions = questions.length;
    const question = questions[currentQuestion];

    return (
      <main className="min-h-screen bg-[#0F0A0D] text-white">
        {/* Header */}
        <div className="border-b border-white/10 bg-[#181118]">
          <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">
                MockMate AI Interview
              </h1>

              <p className="text-gray-400 text-sm mt-1">
                {role}
              </p>
            </div>

            <div className="flex gap-5 items-center">
              <div>
                <p className="text-sm text-gray-400">
                  Elapsed Time
                </p>

                <h2 className="font-bold text-xl">
                  {formatTime()}
                </h2>
              </div>

              <button
                onClick={() => router.push("/dashboard")}
                disabled={submittingAnswer}
                className="px-5 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 disabled:opacity-50 transition"
              >
                Exit
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-8 grid lg:grid-cols-4 gap-8">
          {/* Left panel */}
          <div className="bg-[#181118] border border-white/10 rounded-3xl p-6">
            <h2 className="text-xl font-semibold mb-6">
              Progress
            </h2>

            <div className="space-y-4">
              {questions.map((item, index) => (
                <div
                  key={item.id ?? index}
                  className={`p-3 rounded-xl font-medium ${
                    index < currentQuestion
                      ? "bg-emerald-600"
                      : index === currentQuestion
                        ? "bg-pink-600"
                        : "bg-black/30"
                  }`}
                >
                  {index < currentQuestion ? "✓ " : ""}
                  Question {index + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Center panel */}
          <div className="lg:col-span-2 bg-[#181118] border border-white/10 rounded-3xl p-8">
            <div className="flex justify-between mb-8">
              <h2 className="text-3xl font-bold">
                Question {currentQuestion + 1}
              </h2>

              <span className="text-gray-400">
                {currentQuestion + 1} / {totalQuestions}
              </span>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-3xl p-8 mb-8">
              <p className="text-xl leading-relaxed text-gray-200">
                {question?.question}
              </p>
            </div>

            <textarea
              rows={10}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={submittingAnswer}
              placeholder="Write your answer here..."
              className="w-full bg-black/40 border border-white/10 rounded-3xl p-6 outline-none resize-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition disabled:opacity-60"
            />

            {error && (
              <div
                role="alert"
                className="mt-4 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-4 text-sm"
              >
                {error}
              </div>
            )}

            <div className="flex justify-between mt-8">
              <button
                disabled
                className="px-6 py-3 rounded-xl bg-white/5 text-gray-500 cursor-not-allowed"
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={!answer.trim() || submittingAnswer}
                className="px-8 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
              >
                {submittingAnswer
                  ? "Submitting..."
                  : currentQuestion === totalQuestions - 1
                    ? "Submit Interview"
                    : "Submit Answer"}
              </button>
            </div>
          </div>

          {/* Right panel */}
          <div className="bg-[#181118] border border-white/10 rounded-3xl p-6">
            <h2 className="text-xl font-semibold mb-6">
              Interview Status
            </h2>

            <div className="space-y-5">
              <div>
                <p className="text-sm text-gray-400">Role</p>
                <h3>{role}</h3>
              </div>

              <div>
                <p className="text-sm text-gray-400">Difficulty</p>
                <h3>{difficulty}</h3>
              </div>

              <div>
                <p className="text-sm text-gray-400">Questions</p>
                <h3>{totalQuestions}</h3>
              </div>

              <div>
                <p className="text-sm text-gray-400">Answered</p>
                <h3>{currentQuestion}</h3>
              </div>

              <div>
                <p className="text-sm text-gray-400">Remaining</p>
                <h3>{totalQuestions - currentQuestion}</h3>
              </div>

              <div>
                <p className="text-sm text-gray-400">Status</p>
                <h3 className="text-pink-400">
                  In Progress
                </h3>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return null;
}
