export default function Stats() {

  const stats = [
    {
      value: "10+",
      label: "Interview Roles",
      description:
        "Software, Frontend, Backend & more",
    },
    {
      value: "50+",
      label: "AI Generated Questions",
      description:
        "Dynamic questions based on your profile",
    },
    {
      value: "Real-Time",
      label: "AI Feedback",
      description:
        "Instant evaluation after every session",
    },
    {
      value: "24/7",
      label: "Practice Access",
      description:
        "Prepare anytime at your own pace",
    },
  ];



  return (

    <section
      id="stats"
      className="
        relative
        py-24
      "
    >


      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-6
        "
      >


        {
          stats.map((stat,index)=>(


            <article
              key={index}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                p-7
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-pink-500/40
                shadow-lg
                shadow-black/20
              "
            >


              {/* Glow */}

              <div
                className="
                  absolute
                  -top-20
                  -right-20
                  h-48
                  w-48
                  rounded-full
                  bg-pink-500/20
                  blur-3xl
                  opacity-0
                  group-hover:opacity-100
                  transition
                "
              />





              <div
                className="
                  relative
                  z-10
                "
              >


                <h3
                  className="
                    text-4xl
                    font-black
                    bg-gradient-to-r
                    from-pink-400
                    to-rose-400
                    bg-clip-text
                    text-transparent
                  "
                >

                  {stat.value}

                </h3>



                <p
                  className="
                    mt-4
                    text-lg
                    font-semibold
                    text-white
                  "
                >

                  {stat.label}

                </p>




                <p
                  className="
                    mt-2
                    text-sm
                    leading-relaxed
                    text-gray-400
                  "
                >

                  {stat.description}

                </p>




                <div
                  className="
                    mt-6
                    h-px
                    w-full
                    bg-white/10
                  "
                />



                <p
                  className="
                    mt-4
                    text-xs
                    text-pink-400
                    opacity-0
                    group-hover:opacity-100
                    transition
                  "
                >

                  Powered by MockMate AI

                </p>



              </div>


            </article>


          ))
        }


      </div>


    </section>

  );
}