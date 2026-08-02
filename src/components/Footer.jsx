export default function Footer() {
  return (
    <footer
      className="
        relative
        mt-24
        border-t
        border-white/10
        bg-white/[0.02]
        backdrop-blur-xl
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-14
        "
      >

        <div
          className="
            grid
            md:grid-cols-3
            gap-10
          "
        >


          {/* Brand */}

          <div>

            <div className="flex items-center gap-3">

              <img
                src="/logo.png"
                alt="MockMate Logo"
                className="
                  w-10
                  h-10
                  object-contain
                "
              />


              <h3
                className="
                  text-2xl
                  font-black
                  text-white
                "
              >
                MockMate
                <span className="text-pink-400">
                  AI
                </span>
              </h3>

            </div>



            <p
              className="
                mt-5
                max-w-sm
                text-gray-400
                leading-relaxed
              "
            >
              AI-powered interview preparation platform designed to help
              students and professionals practice smarter, improve faster,
              and perform with confidence.
            </p>


          </div>







          {/* Navigation */}

          <div>

            <h4
              className="
                font-semibold
                text-white
                mb-5
              "
            >
              Explore
            </h4>


            <div
              className="
                flex
                flex-col
                gap-3
                text-sm
                text-gray-400
              "
            >

              <a
                href="#features"
                className="
                  hover:text-pink-400
                  transition
                "
              >
                Features
              </a>


              <a
                href="#how-it-works"
                className="
                  hover:text-pink-400
                  transition
                "
              >
                How It Works
              </a>


              <a
                href="#why"
                className="
                  hover:text-pink-400
                  transition
                "
              >
                Why MockMate
              </a>


              <a
                href="#preview"
                className="
                  hover:text-pink-400
                  transition
                "
              >
                Experience
              </a>


            </div>


          </div>









          {/* Project */}

          <div>


            <h4
              className="
                font-semibold
                text-white
                mb-5
              "
            >
              About
            </h4>



            <p
              className="
                text-sm
                text-gray-400
                leading-relaxed
              "
            >
              Built to simulate realistic interview environments with
              AI-driven feedback, performance insights, and personalized
              improvement tracking.
            </p>


          </div>


        </div>








        {/* Bottom */}

        <div
          className="
            mt-12
            pt-6
            border-t
            border-white/10
            flex
            items-center
            justify-center
          "
        >


          <p
            className="
              text-sm
              text-gray-500
            "
          >
            © {new Date().getFullYear()} MockMate AI. All rights reserved.
          </p>



        </div>


      </div>


    </footer>
  );
}