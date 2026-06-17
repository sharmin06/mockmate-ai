export default function Features() {
  return (
    <section className="grid md:grid-cols-3 gap-8 px-8 pb-24">

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 transition hover:-translate-y-2 hover:border-purple-500">
        <h2 className="text-2xl font-bold mb-3">
          🎤 AI Interviews
        </h2>

        <p className="text-gray-400">
          Practice realistic role-specific interview questions.
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 transition hover:-translate-y-2 hover:border-purple-500">
        <h2 className="text-2xl font-bold mb-3">
          📊 Smart Feedback
        </h2>

        <p className="text-gray-400">
          Detailed performance reports after every interview.
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 transition hover:-translate-y-2 hover:border-purple-500">
        <h2 className="text-2xl font-bold mb-3">
          🚀 Improve Faster
        </h2>

        <p className="text-gray-400">
          Build confidence and identify weak areas quickly.
        </p>
      </div>

    </section>
  );
}