"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("mockmate_user");

    if (!storedUser) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    fetchInterviews(parsedUser.id);
  }, []);

  const fetchInterviews = async (userId) => {
  try {
    const token = localStorage.getItem("mockmate_token");

const res = await fetch(`/api/interviews`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
    const data = await res.json();

    const parsedInterviews = (data.interviews || []).map((item) => {
      let feedback = {};

      try {
        feedback = JSON.parse(item.feedback);
      } catch (e) {
        feedback = {};
      }

      return {
        ...item,
        overallScore: feedback.overallScore || item.score || 0,
        technicalScore: feedback.technicalScore || 0,
        communicationScore: feedback.communicationScore || 0,
        confidenceScore: feedback.confidenceScore || 0,
        strengths: feedback.strengths || [],
        weaknesses: feedback.weaknesses || [],
        suggestions: feedback.suggestions || [],
        verdict: feedback.verdict || "",
      };
    });

    setInterviews(parsedInterviews);

  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

  const handleLogout = async () => {

  await fetch("/api/logout", {
    method: "POST",
  });

  localStorage.removeItem("mockmate_user");
  localStorage.removeItem("mockmate_token");

  router.push("/login");
};

  // metrics
  const total = interviews.length;

  const avgScore =
    total > 0
      ? Math.round(
          interviews.reduce((acc, i) => acc + (i.overallScore || 0), 0) /
            total
        )
      : 0;

  const best = total
    ? Math.max(...interviews.map((i) => i.overallScore || 0))
    : 0;

  const latest = interviews[0];

  if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center text-white bg-[#0F0A0D]">
      Loading...
    </div>
  );
}

return (
  <main className="min-h-screen bg-[#0F0A0D] text-white">

    <div className="max-w-7xl mx-auto px-6 py-10">


      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, {user?.name}
          </h1>

          <p className="text-gray-400 mt-2">
            Track your interview progress and improve your performance
          </p>
        </div>


        <div className="flex gap-3">

          <button
            onClick={() => router.push("/interview")}
            className="px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 transition font-medium"
          >
            Start Interview
          </button>


          <button
            onClick={handleLogout}
            className="px-5 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition"
          >
            Logout
          </button>

        </div>

      </div>



      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">

        <StatCard label="Total Interviews" value={total} />
        <StatCard label="Average Score" value={`${avgScore}%`} />
        <StatCard label="Best Score" value={`${best}%`} />
        <StatCard label="Latest Score" value={`${latest?.overallScore || 0}%`} />

      </div>




      {/* AI INSIGHT */}
      <div className="mt-10 p-6 rounded-2xl bg-[#181118] border border-white/10">

        <h2 className="text-lg font-semibold mb-4">
          Performance Insight
        </h2>


        {total === 0 ? (

          <p className="text-gray-400">
            Complete your first interview to generate performance insights.
          </p>

        ) : (

          <div className="space-y-3 text-sm text-gray-300">

            {avgScore >= 75 && (
              <p className="text-emerald-400">
                Strong performance. Keep refining your interview skills.
              </p>
            )}


            {avgScore < 75 && avgScore >= 50 && (
              <p className="text-yellow-400">
                Good progress. Focus on improving technical depth.
              </p>
            )}


            {avgScore < 50 && (
              <p className="text-red-400">
                More practice is recommended to improve confidence.
              </p>
            )}


            <p>
              Latest interview score:{" "}
              <span className="text-pink-400 font-semibold">
                {latest?.overallScore || 0}%
              </span>
            </p>


          </div>

        )}

      </div>





      {/* SKILL BREAKDOWN */}
      {latest && (

        <div className="mt-10 p-6 rounded-2xl bg-[#181118] border border-white/10">

          <h2 className="text-lg font-semibold mb-6">
            Latest Interview Skills
          </h2>


          <Skill 
            label="Communication" 
            value={latest.communicationScore} 
          />

          <Skill 
            label="Technical Knowledge" 
            value={latest.technicalScore} 
          />

          <Skill 
            label="Confidence" 
            value={latest.confidenceScore} 
          />

        </div>

      )}






      {/* HISTORY */}
      <div className="mt-10">

        <h2 className="text-lg font-semibold mb-4">
          Interview History
        </h2>


        {interviews.length === 0 ? (

          <div className="p-10 text-center rounded-2xl bg-[#181118] border border-white/10">

            <p className="text-gray-400">
              No interviews yet. Start your first practice session.
            </p>

          </div>


        ) : (

          <div className="grid gap-4">


            {interviews.map((item, i) => (

              <div
                key={i}
                className="flex items-center justify-between p-5 rounded-2xl bg-[#181118] border border-white/10 hover:border-pink-500/30 transition"
              >

                <div>

                  <p className="font-semibold">
                    {item.role || "Interview"}
                  </p>

                  <p className="text-sm text-gray-400">
                    Score: {item.overallScore}%
                  </p>

                </div>


                <span className="text-xs text-gray-500">
                  {new Date(item.created_at).toLocaleString()}
                </span>


              </div>

            ))}


          </div>

        )}

      </div>


    </div>

  </main>
);
}


/* UI COMPONENTS */


function StatCard({ label, value }) {

  return (

    <div className="p-6 rounded-2xl bg-[#181118] border border-white/10 hover:border-pink-500/30 transition">

      <p className="text-gray-400 text-sm">
        {label}
      </p>

      <h3 className="text-2xl font-bold mt-2 text-white">
        {value}
      </h3>

    </div>

  );

}



function Skill({ label, value = 0 }) {

  return (

    <div className="mb-4">


      <div className="flex justify-between text-sm text-gray-400">

        <span>{label}</span>

        <span>{value}%</span>

      </div>



      <div className="w-full h-2 bg-black/40 rounded-full mt-2">

        <div
          className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all"
          style={{ width: `${value}%` }}
        />

      </div>


    </div>

  );

}