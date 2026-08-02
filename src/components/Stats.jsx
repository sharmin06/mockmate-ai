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
        pt-10
        pb-3
      "
    >

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-4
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
                rounded-2xl
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                p-5
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-pink-500/40
                shadow-lg
                shadow-black/20
              "
            >

              {/* Glow */}

              <div
                className="
                  absolute
                  -top-16
                  -right-16
                  h-36
                  w-36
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
                    text-3xl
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
                    mt-2
                    text-base
                    font-semibold
                    text-white
                  "
                >
                  {stat.label}
                </p>


                <p
                  className="
                    mt-1
                    text-xs
                    leading-relaxed
                    text-gray-400
                  "
                >
                  {stat.description}
                </p>


                <div
                  className="
                    mt-3
                    h-px
                    w-full
                    bg-white/10
                  "
                />


                <p
                  className="
                    mt-2
                    text-[11px]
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