import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import InterviewPreview from "@/components/InterviewPreview";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import WhyMockMate from "@/components/WhyMockMate";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {


  return (

    <main
      className="
        min-h-screen
        overflow-hidden
        bg-[#0F0A0D]
        text-white
        relative
      "
    >



      {/* Global Background Effects */}

      <div
        className="
          fixed
          inset-0
          pointer-events-none
        "
      >


        <div
          className="
            absolute
            top-[-250px]
            left-1/2
            -translate-x-1/2
            h-[700px]
            w-[700px]
            rounded-full
            bg-pink-600/20
            blur-[220px]
          "
        />


        <div
          className="
            absolute
            bottom-[-200px]
            right-[-100px]
            h-[500px]
            w-[500px]
            rounded-full
            bg-rose-500/10
            blur-[200px]
          "
        />


      </div>






      <Navbar />





      {/* Hero */}

      <Hero />





      {/* Platform Stats */}

      <section
        className="
          relative
          max-w-7xl
          mx-auto
          px-6
        "
      >

        <Stats />

      </section>


<section
className="
relative
max-w-7xl
mx-auto
px-6
">

<HowItWorks />

</section>




      {/* Product Preview */}

      <section
        className="
          relative
          max-w-7xl
          mx-auto
          px-6
        "
      >

        <InterviewPreview />

      </section>







      {/* Features */}

      <section
        className="
          relative
          max-w-7xl
          mx-auto
          px-6
        "
      >

        <Features />

      </section>

<section
className="
relative
max-w-7xl
mx-auto
px-6
">

<WhyMockMate />

</section>






      <Footer />



    </main>

  );

}