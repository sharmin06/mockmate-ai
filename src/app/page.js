import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import InterviewPreview from "@/components/InterviewPreview";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white relative overflow-hidden">

      {/* background layers */}
      <div className="absolute inset-0">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600 blur-[220px] opacity-20" />
        <div className="absolute bottom-[-200px] right-0 w-[600px] h-[600px] bg-purple-600 blur-[200px] opacity-10" />
      </div>

      <Navbar />

      {/* HERO TAKES FULL IMPACT */}
      <section className="relative pt-16 pb-10">
        <Hero />
      </section>

      {/* FLOATING STATS (IMPORTANT CHANGE) */}
      <section className="relative -mt-10 max-w-6xl mx-auto px-6">
        <Stats />
      </section>

      {/* WIDE PREVIEW SECTION */}
      <section className="max-w-6xl mx-auto px-6 mt-20">
        <InterviewPreview />
      </section>

      {/* FEATURES LAST */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <Features />
      </section>

    </main>
  );
}