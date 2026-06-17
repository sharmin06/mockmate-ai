import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import InterviewPreview from "../components/InterviewPreview";
import Features from "../components/Features";
import Stats from "../components/Stats";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">

    <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>  

      <Navbar />

      <Hero />

      <Stats />

      <InterviewPreview />

      <Features />

    </main>
  );
}