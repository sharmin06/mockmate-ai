import Link from "next/link";
export default function Hero() {
  return (
    <section className="text-center py-24 px-6">
    <div className="inline-block mb-6 px-4 py-2 rounded-full border border-purple-500 text-purple-400">
     AI-Powered Interview Preparation
    </div>
      <h1 className="text-8xl font-bold mb-6 leading-tight">

        Ace Your Next

        <span className="block bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Technical Interview
        </span>

      </h1>

      <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
        Practice realistic mock interviews, receive AI-powered
        feedback, and improve your confidence before the real thing.
      </p>

<Link href="/login">
  <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-xl text-lg font-semibold transition hover:scale-105">
    Start Free Interview
  </button>
</Link>

    </section>
  );
}