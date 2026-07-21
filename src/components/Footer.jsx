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

            <p
              className="
                mt-4
                max-w-sm
                text-gray-400
                leading-relaxed
              "
            >
              Practice realistic interviews, receive AI-powered feedback,
              and build confidence before your next opportunity.
            </p>

          </div>





          {/* Quick Links */}

          <div>

            <h4
              className="
                font-semibold
                text-white
                mb-4
              "
            >
              Quick Links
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
              <a href="#features" className="hover:text-pink-400 transition">
                Features
              </a>

              <a href="#how-it-works" className="hover:text-pink-400 transition">
                How It Works
              </a>

              <a href="#why" className="hover:text-pink-400 transition">
                Why MockMate
              </a>
            </div>

          </div>






          {/* Creator */}

          <div>

            <h4
              className="
                font-semibold
                text-white
                mb-4
              "
            >
              Creator
            </h4>

            <div className="space-y-3">

              <div
                className="
                  inline-flex
                  items-center
                  rounded-full
                  px-3
                  py-1.5
                  bg-pink-500/10
                  border
                  border-pink-500/20
                  text-pink-400
                  text-sm
                "
              >
                Designed & Developed by Sharmin Sayed
              </div>

              <p
                className="
                  text-sm
                  text-gray-400
                "
              >
                sharmins0206@email.com
              </p>

            </div>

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
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-4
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

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Crafted with ❤️ for students and job seekers.
          </p>

        </div>

      </div>
    </footer>
  );
}