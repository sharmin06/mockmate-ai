export default function Features() {

  const features = [
    {
      title: "AI Interviews",
      description:
        "Practice realistic technical and HR interviews powered by AI.",
    },
    {
      title: "Role Preparation",
      description:
        "Train for specific roles like Frontend, Backend, and Software Engineering.",
    },
    {
      title: "Smart Feedback",
      description:
        "Get insights on communication, confidence, and technical accuracy.",
    },
    {
      title: "Performance Analytics",
      description:
        "Track your improvement and identify areas to improve.",
    },
  ];


  return (

    <section
      id="features"
      className="
        relative
        py-16
        overflow-hidden
      "
    >



      <header
        className="
          max-w-2xl
          mx-auto
          text-center
        "
      >

        <p
          className="
            text-pink-400
            text-xs
            uppercase
            tracking-widest
            font-semibold
          "
        >
          Platform Features
        </p>


        <h2
          className="
            mt-3
            text-3xl
            md:text-4xl
            font-black
            text-white
          "
        >
          Everything You Need To
          Crack Your Interview
        </h2>


        <p
          className="
            mt-4
            text-gray-400
          "
        >
          MockMate combines AI simulation, feedback,
          and analytics into one interview preparation system.
        </p>


      </header>






      <div
        className="
          relative
          mt-14
          max-w-5xl
          mx-auto
          grid
          md:grid-cols-2
          gap-8
          items-center
        "
      >




        {/* Center AI Core */}


        <div
          className="
            hidden
            md:flex
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            h-40
            w-40
            rounded-full
            bg-pink-500/10
            border
            border-pink-500/30
            backdrop-blur-xl
            items-center
            justify-center
            shadow-xl
            shadow-pink-500/20
          "
        >

          <div
            className="
              h-28
              w-28
              rounded-full
              bg-[#181118]
              border
              border-pink-500/20
              flex
              items-center
              justify-center
              text-center
            "
          >

            <span
              className="
                text-white
                font-black
                text-lg
              "
            >
              MockMate
              <span className="text-pink-400">
                AI
              </span>
            </span>


          </div>

        </div>








        {
          features.map((feature,index)=>(


            <article
              key={index}
              className="
                group
                relative
                rounded-full
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                p-6
                hover:border-pink-500/40
                transition
                duration-300
              "
            >


              <div
                className="
                  flex
                  items-center
                  gap-5
                "
              >


                <div
                  className="
                    h-12
                    w-12
                    shrink-0
                    rounded-full
                    bg-pink-500/10
                    border
                    border-pink-500/20
                    flex
                    items-center
                    justify-center
                    text-pink-400
                    font-bold
                  "
                >

                  0{index+1}

                </div>





                <div>


                  <h3
                    className="
                      text-lg
                      font-bold
                      text-white
                    "
                  >
                    {feature.title}
                  </h3>



                  <p
                    className="
                      mt-1
                      text-sm
                      text-gray-400
                    "
                  >
                    {feature.description}
                  </p>


                </div>


              </div>



            </article>


          ))
        }



      </div>





    </section>

  );

}