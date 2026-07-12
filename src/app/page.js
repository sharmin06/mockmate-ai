import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import InterviewPreview from "@/components/InterviewPreview";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0A0D] text-white relative overflow-hidden">

      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-pink-600 blur-[220px] opacity-20" />
        <div className="absolute bottom-[-200px] right-0 w-[500px] h-[500px] bg-rose-500 blur-[200px] opacity-10" />
      </div>

      <Navbar />

      <section className="relative pt-16 pb-10">
        <Hero />
      </section>

      <section className="relative -mt-10 max-w-6xl mx-auto px-6">
        <Stats />
      </section>

      <section className="max-w-6xl mx-auto px-6 mt-20">
        <InterviewPreview />
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24">
        <Features />
      </section>

    </main>
  );
}