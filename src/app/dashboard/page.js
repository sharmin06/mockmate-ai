"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {

  const [user, setUser] = useState(null);

  const router = useRouter();

  useEffect(() => {

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {

      router.push("/login");

    } else {

      setUser(storedUser);

    }

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("user");

    router.push("/login");

  };

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-black text-white">

      <div className="max-w-5xl mx-auto px-8 py-12">

        {/* Header */}

        <div className="mb-16">

          <p className="text-purple-400 text-sm tracking-widest uppercase mb-3">
            MockMate AI
          </p>

          <h1 className="text-5xl font-bold mb-4">
            Welcome back, {user.name}.
          </h1>

          <p className="text-gray-400 text-lg mb-8">
            Ready for your next interview?
          </p>

          <div className="flex gap-4">

            <Link href="/interview">
              <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
                New Interview
              </button>
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>

          </div>

        </div>

        {/* Recent Interviews */}

        <section className="border border-gray-800 rounded-3xl p-8 mb-8">

          <h2 className="text-2xl font-semibold mb-8">
            Recent Interviews
          </h2>

          <div className="space-y-6">

            <div className="flex justify-between">
              <div>
                <h3 className="font-medium">
                  Frontend Developer
                </h3>

                <p className="text-gray-500 text-sm">
                  Completed • 2 days ago
                </p>
              </div>

              <span className="text-green-400">
                Completed
              </span>
            </div>

            <div className="flex justify-between">
              <div>
                <h3 className="font-medium">
                  AI Engineer
                </h3>

                <p className="text-gray-500 text-sm">
                  Completed • 5 days ago
                </p>
              </div>

              <span className="text-green-400">
                Completed
              </span>
            </div>

            <div className="flex justify-between">
              <div>
                <h3 className="font-medium">
                  Backend Developer
                </h3>

                <p className="text-gray-500 text-sm">
                  Completed • 1 week ago
                </p>
              </div>

              <span className="text-green-400">
                Completed
              </span>
            </div>

          </div>

        </section>

        {/* AI Feedback Summary */}

        <section className="border border-gray-800 rounded-3xl p-8">

          <h2 className="text-2xl font-semibold mb-8">
            AI Feedback Summary
          </h2>

          <div className="space-y-4 text-gray-300">

            <p>
              ✓ Strong communication skills.
            </p>

            <p>
              ✓ Good confidence while answering questions.
            </p>

            <p>
              ⚠ Technical explanations could be more detailed.
            </p>

          </div>

        </section>

      </div>

    </main>
  );
}