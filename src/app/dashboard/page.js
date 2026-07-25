"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PerformanceChart from "@/components/PerformanceChart";

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetchUser();
  fetchInterviews();
}, []);

const fetchUser = async () => {
  try {

    const res = await fetch("/api/profile");

    const data = await res.json();

    if (!data.success) {
      router.push("/login");
      return;
    }

    setUser(data.user);

  } catch (error) {

    console.error(error);
    router.push("/login");

  }
};

  const fetchInterviews = async () => {
  try {
    const res = await fetch("/api/interviews");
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

  const handleLogout = async () => {

  await fetch("/api/logout", {
    method:"POST",
  });

  router.push("/login");

};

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


      {/* HERO */}

<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#181118] p-8">

  {/* background glow */}
  <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-pink-500/10 blur-3xl"></div>

  <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-8">

    <div>

      <p className="text-pink-400 font-medium">
        AI Interview Dashboard
      </p>

      <h1 className="text-4xl font-bold mt-3">
        Welcome back, {user?.name}
      </h1>

      <p className="text-gray-400 mt-4 max-w-2xl leading-7">

        Continue sharpening your interview skills with AI-powered mock interviews,
        personalized feedback and detailed performance analysis.

      </p>

      <div className="mt-8 flex gap-4">

        <button
 onClick={() => router.push("/profile")}
 className="px-5 py-2 rounded-xl bg-pink-500/10 border border-pink-500/30 hover:bg-pink-500/20 transition"
>
 Profile
</button>

        <button
          onClick={() => router.push("/interview")}
          className="px-7 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 transition font-semibold"
        >
          Start Interview
        </button>

        <button
          onClick={handleLogout}
          className="px-7 py-3 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 transition"
        >
          Logout
        </button>

      </div>

    </div>

    {/* AI Coach */}

    <div className="lg:w-[340px] rounded-2xl bg-[#23161F] border border-pink-500/20 p-6">

      <p className="text-pink-400 font-medium">
        AI Coach
      </p>

      <h3 className="text-xl font-semibold mt-3">
        Current Assessment
      </h3>

      <p className="text-gray-400 mt-4 leading-7">

        {total === 0
          ? "Complete your first interview to receive personalized coaching."
          : avgScore >= 75
          ? "You're performing well. Focus on consistency and deeper technical explanations."
          : avgScore >= 50
          ? "You're making good progress. Strengthen your technical concepts to improve."
          : "Build confidence by completing more interview practice sessions."}

      </p>

    </div>

  </div>

</div>


      {/* ANALYTICS */}

<div className="grid lg:grid-cols-4 gap-6 mt-10">

  <StatCard
    title="Total Interviews"
    value={total}
    subtitle="Completed Sessions"
    accent="pink"
  />

  <StatCard
    title="Average Score"
    value={`${avgScore}%`}
    subtitle="Overall Performance"
    accent="blue"
  />

  <StatCard
    title="Best Score"
    value={`${best}%`}
    subtitle="Highest Achievement"
    accent="green"
  />

  <StatCard
    title="Latest Score"
    value={`${latest?.overallScore || 0}%`}
    subtitle="Most Recent Interview"
    accent="purple"
  />

</div>

{/* PERFORMANCE GRAPH */}

<div className="mt-10">
  <PerformanceChart interviews={interviews} />
</div>


     {/* PERFORMANCE ANALYTICS */}

<div className="grid lg:grid-cols-3 gap-6 mt-10">

  {/* LEFT */}

  <div className="lg:col-span-2 rounded-3xl bg-[#181118] border border-white/10 p-8">

    <p className="text-pink-400 font-medium">
      AI Performance Analysis
    </p>

    <h2 className="text-2xl font-bold mt-2">
      Your Interview Progress
    </h2>

    <p className="text-gray-400 mt-2">
      Generated from your latest interview performance.
    </p>

    <div className="mt-8 space-y-7">

      <Skill
        label="Overall Progress"
        value={avgScore}
      />

      <Skill
        label="Communication"
        value={latest?.communicationScore || 0}
      />

      <Skill
        label="Technical Knowledge"
        value={latest?.technicalScore || 0}
      />

      <Skill
        label="Confidence"
        value={latest?.confidenceScore || 0}
      />

    </div>

  </div>



  {/* RIGHT */}

  <div className="rounded-3xl bg-[#181118] border border-white/10 p-8">

    <p className="text-pink-400 font-medium">
      Recommendation
    </p>

    <h2 className="text-xl font-bold mt-3">
      AI Coach
    </h2>

    <div className="mt-6 space-y-6">

      {total === 0 && (

        <div>

          <p className="text-gray-400 leading-7">

            Complete your first interview to unlock
            personalized recommendations.

          </p>

        </div>

      )}

      {total > 0 && (

        <>

          <div>

            <p className="text-sm text-gray-500">

              Current Level

            </p>

            <p className="text-lg font-semibold mt-1">

              {avgScore >= 80
                ? "Advanced"
                : avgScore >= 60
                ? "Intermediate"
                : "Beginner"}

            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">

              Focus Area

            </p>

            <p className="mt-1 text-gray-300">

              {latest?.technicalScore <
              latest?.communicationScore

                ? "Improve technical explanations and provide more detailed examples."

                : "Work on confidence and communication while answering questions."}

            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">

              Suggested Action

            </p>

            <p className="mt-1 text-gray-300">

              Complete another mock interview to improve your consistency.

            </p>

          </div>

        </>

      )}

    </div>

  </div>

</div>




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


<p className="text-xs text-gray-500 mt-1">
{new Date(item.created_at).toLocaleString()}
</p>


</div>




<button

onClick={()=>{

localStorage.setItem(
"mockmate_result",
JSON.stringify({
overallScore:item.overallScore,
technicalScore:item.technicalScore,
communicationScore:item.communicationScore,
confidenceScore:item.confidenceScore,
strengths:item.strengths,
weaknesses:item.weaknesses,
suggestions:item.suggestions,
verdict:item.verdict
})
);


router.push("/interview/result");


}}

className="px-4 py-2 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-300 hover:bg-pink-500/20 transition text-sm"

>

View Result →

</button>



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


function StatCard({ title, value, subtitle, accent }) {

  const colors = {
    pink: "from-pink-500/20 to-pink-500/5 border-pink-500/20",
    blue: "from-sky-500/20 to-sky-500/5 border-sky-500/20",
    green: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20",
    purple: "from-violet-500/20 to-violet-500/5 border-violet-500/20",
  };

  return (

    <div
      className={`
      rounded-3xl
      border
      bg-gradient-to-br
      ${colors[accent]}
      p-6
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-lg
      `}
    >

      <p className="text-gray-400 text-sm">
        {title}
      </p>

      <h2 className="text-4xl font-bold mt-4">
        {value}
      </h2>

      <p className="text-gray-500 text-sm mt-2">
        {subtitle}
      </p>

    </div>

  );

}

function Skill({ label, value = 0 }) {

  return (

    <div>

      <div className="flex justify-between mb-2">

        <span className="text-gray-300">

          {label}

        </span>

        <span className="text-pink-400 font-medium">

          {value}%

        </span>

      </div>

      <div className="h-3 rounded-full bg-[#2B2028] overflow-hidden">

        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-700"
          style={{ width: `${value}%` }}
        />

      </div>

    </div>

  );

}