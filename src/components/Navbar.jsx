"use client";

import { useRouter } from "next/navigation";


export default function Navbar() {

  const router = useRouter();


  const scrollTo = (section) => {

    const element = document.getElementById(section);

    if (element) {

      const navbarHeight = 80;

      const position =
        element.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight;


      window.scrollTo({
        top: position,
        behavior: "smooth",
      });

    }

  };



  return (

    <header
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        px-4
        pt-4
      "
    >


      <nav
        className="
          max-w-7xl
          mx-auto
          rounded-2xl
          border
          border-white/10
          bg-[#0F0A0D]/80
          backdrop-blur-xl
          shadow-lg
          shadow-black/20
        "
      >


        <div
          className="
            h-16
            px-6
            flex
            items-center
            justify-between
          "
        >



          {/* BRAND */}

          <button

            onClick={() => router.push("/")}

            className="
              flex
              items-center
              gap-2
              text-xl
              font-black
              tracking-tight
              text-white
              hover:scale-105
              transition
            "

          >

            <img
              src="/logo.png"
              alt="MockMate Logo"
              className="
                w-8
                h-8
                object-contain
              "
            />


            <span>

              MockMate

              <span
                className="
                  text-pink-400
                "
              >
                AI
              </span>

            </span>


          </button>





          {/* NAV LINKS */}


          <div
            className="
              hidden
              md:flex
              items-center
              gap-8
              text-sm
              text-gray-300
            "
          >



            <button
              onClick={() => scrollTo("features")}
              className="
                hover:text-pink-400
                transition
              "
            >
              Features
            </button>





            <button
              onClick={() => scrollTo("how-it-works")}
              className="
                hover:text-pink-400
                transition
              "
            >
              How It Works
            </button>





            <button
              onClick={() => scrollTo("why")}
              className="
                hover:text-pink-400
                transition
              "
            >
              Why MockMate
            </button>





            <button
              onClick={() => scrollTo("preview")}
              className="
                hover:text-pink-400
                transition
              "
            >
              Experience
            </button>



          </div>





          {/* ACTION BUTTONS */}



          <div
            className="
              flex
              items-center
              gap-3
            "
          >




            <button
              onClick={() => router.push("/login")}
              className="
                hidden
                sm:block
                px-5
                py-2.5
                rounded-xl
                border
                border-white/10
                bg-white/5
                text-sm
                text-white
                hover:bg-white/10
                transition
              "
            >
              Login
            </button>





            <button
              onClick={() => router.push("/register")}
              className="
                px-5
                py-2.5
                rounded-xl
                bg-gradient-to-r
                from-pink-600
                to-rose-500
                text-sm
                font-semibold
                text-white
                shadow-lg
                shadow-pink-500/20
                hover:scale-105
                transition
              "
            >
              Get Started
            </button>



          </div>





        </div>


      </nav>


    </header>

  );

}