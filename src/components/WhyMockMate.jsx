export default function WhyMockMate() {


  const problems = [
    {
      title:"Random Practice",
      description:
      "Practice lacks structure and often does not match real interview situations."
    },
    {
      title:"No Real Feedback",
      description:
      "You answer questions but don't know exactly where you need improvement."
    },
    {
      title:"No Progress Visibility",
      description:
      "Without analytics, improvement becomes difficult to measure."
    },
  ];



  const solutions = [
    {
      title:"AI Interview Simulation",
      description:
      "Practice realistic interviews customized for your role and goals."
    },
    {
      title:"Instant AI Feedback",
      description:
      "Analyze communication, technical skills, confidence, and answer quality."
    },
    {
      title:"Continuous Improvement",
      description:
      "Track progress and improve after every interview session."
    },
  ];



  return (

    <section
      id="why"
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
            uppercase
            tracking-widest
            text-xs
            font-semibold
          "
        >
          Why MockMate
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

          Prepare Smarter.
          Interview Better.

        </h2>



        <p
          className="
            mt-4
            text-base
            text-gray-400
          "
        >

          Traditional practice helps you repeat questions.
          MockMate helps you build interview confidence.

        </p>



      </header>









      <div
        className="
          mt-10
          grid
          lg:grid-cols-2
          gap-6
        "
      >





        {/* Traditional */}


        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
            p-6
          "
        >



          <div
            className="
              flex
              items-center
              gap-3
              mb-6
            "
          >

            <div
              className="
                h-9
                w-9
                rounded-xl
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-gray-400
                text-sm
              "
            >
              ✕
            </div>



            <h3
              className="
                text-lg
                font-bold
                text-white
              "
            >
              Traditional Preparation
            </h3>


          </div>





          <div
            className="
              space-y-4
            "
          >

            {
              problems.map((item,index)=>(

                <div
                  key={index}
                  className="
                    rounded-xl
                    bg-black/20
                    border
                    border-white/10
                    p-4
                  "
                >

                  <h4
                    className="
                      text-sm
                      font-semibold
                      text-white
                    "
                  >
                    {item.title}
                  </h4>


                  <p
                    className="
                      mt-2
                      text-sm
                      text-gray-400
                      leading-relaxed
                    "
                  >
                    {item.description}
                  </p>


                </div>

              ))
            }

          </div>


        </div>









        {/* MockMate */}


        <div
          className="
            rounded-3xl
            border
            border-pink-500/20
            bg-pink-500/[0.05]
            backdrop-blur-xl
            p-6
            shadow-lg
            shadow-pink-500/10
          "
        >



          <div
            className="
              flex
              items-center
              gap-3
              mb-6
            "
          >

            <div
              className="
                h-9
                w-9
                rounded-xl
                bg-pink-500/10
                border
                border-pink-500/20
                flex
                items-center
                justify-center
                text-pink-400
                text-sm
                font-bold
              "
            >
              ✓
            </div>



            <h3
              className="
                text-lg
                font-bold
                text-white
              "
            >
              MockMate AI
            </h3>


          </div>







          <div
            className="
              space-y-4
            "
          >

            {
              solutions.map((item,index)=>(


                <div
                  key={index}
                  className="
                    rounded-xl
                    bg-black/20
                    border
                    border-pink-500/10
                    p-4
                    hover:border-pink-500/40
                    transition
                  "
                >

                  <h4
                    className="
                      text-sm
                      font-semibold
                      text-white
                    "
                  >
                    {item.title}
                  </h4>



                  <p
                    className="
                      mt-2
                      text-sm
                      text-gray-300
                      leading-relaxed
                    "
                  >
                    {item.description}
                  </p>


                </div>


              ))
            }


          </div>


        </div>




      </div>


    </section>

  );

}