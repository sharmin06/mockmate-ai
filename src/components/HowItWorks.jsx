export default function HowItWorks() {


  const steps = [
    {
      number:"01",
      title:"Choose Your Interview Goal",
      description:
        "Select your role, experience level, and interview type to create a personalized preparation path.",
      preview:
        "Frontend Developer • Technical Interview"
    },

    {
      number:"02",
      title:"AI Creates Your Interview",
      description:
        "MockMate generates realistic questions that match your target role and industry expectations.",
      preview:
        "Question Generated ✓"
    },

    {
      number:"03",
      title:"Practice With AI Interviewer",
      description:
        "Answer naturally while MockMate evaluates your technical knowledge and communication.",
      preview:
        "Live Interview Session"
    },

    {
      number:"04",
      title:"Receive Smart Feedback",
      description:
        "Understand your strengths, weaknesses, and exactly what to improve.",
      preview:
        "Performance Score: 91%"
    },
  ];



  return (

    <section
      id="how-it-works"
      className="
        relative
        py-14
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
          How MockMate Works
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

          Your AI Interview Journey
          In Four Simple Steps

        </h2>




        <p
          className="
            mt-4
            text-base
            text-gray-400
          "
        >

          From selecting your goal to receiving feedback,
          MockMate guides your complete interview preparation.

        </p>


      </header>








      <div
        className="
          relative
          mt-10
          grid
          sm:grid-cols-2
          lg:grid-cols-4
          gap-5
        "
      >



        {
          steps.map((step,index)=>(


            <article
              key={index}
              className="
                group
                relative
                rounded-2xl
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                p-5
                overflow-hidden
                hover:border-pink-500/40
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >



              <div
                className="
                  absolute
                  -right-12
                  -top-12
                  h-32
                  w-32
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



                <div
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >

                  <span
                    className="
                      text-3xl
                      font-black
                      text-pink-500/30
                    "
                  >
                    {step.number}
                  </span>


                  <div
                    className="
                      h-8
                      w-8
                      rounded-lg
                      bg-pink-500/10
                      border
                      border-pink-500/20
                      flex
                      items-center
                      justify-center
                      text-pink-400
                      text-sm
                    "
                  >
                    ✓
                  </div>


                </div>





                <h3
                  className="
                    mt-5
                    text-lg
                    font-bold
                    text-white
                    leading-tight
                  "
                >
                  {step.title}
                </h3>




                <p
                  className="
                    mt-3
                    text-sm
                    text-gray-400
                    leading-relaxed
                  "
                >

                  {step.description}

                </p>






                <div
                  className="
                    mt-5
                    rounded-xl
                    border
                    border-white/10
                    bg-black/30
                    p-3
                  "
                >


                  <p
                    className="
                      text-[10px]
                      text-gray-500
                      tracking-wider
                    "
                  >
                    MOCKMATE AI
                  </p>



                  <p
                    className="
                      mt-1
                      text-xs
                      text-pink-400
                      font-medium
                    "
                  >

                    {step.preview}

                  </p>


                </div>



              </div>


            </article>


          ))
        }



      </div>









      <div
        className="
          mt-10
          text-center
        "
      >
    </div>
    
    </section>

  );

}