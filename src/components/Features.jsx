export default function Features() {
  const features = [
    "AI Dynamic Questions",
    "Real-Time Evaluation",
    "Performance Analytics",
    "Interview History",
    "Adaptive Difficulty",
    "Confidence Tracking",
  ];

  return (
    
    <div>

    <div id="features"></div>

      <h2 className="text-4xl font-bold text-center">
        Built for Real Interview Mastery
      </h2>

      <p className="text-center text-gray-400 mt-4">
        Everything you need to simulate real-world interviews
      </p>

      {/* IMPORTANT: asymmetric layout */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">

        <div className="md:col-span-2 p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="font-semibold text-xl">{features[0]}</h3>
          <p className="text-gray-400 mt-2">
            AI generates realistic interview questions based on role and performance.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="font-semibold">{features[1]}</h3>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="font-semibold">{features[2]}</h3>
        </div>

        <div className="md:col-span-2 p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="font-semibold text-xl">{features[3]}</h3>
          <p className="text-gray-400 mt-2">
            Track every interview attempt and improvement over time.
          </p>
        </div>

      </div>

    </div>
  );
}