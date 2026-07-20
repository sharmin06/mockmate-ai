export default function InterviewPreview() {

  return (

    <section
      id="preview"
      className="
        relative
        py-24
      "
    >


      <article
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          p-8
          md:p-10
          shadow-2xl
          shadow-black/30
        "
      >


        {/* Background Glow */}

        <div
          className="
            absolute
            -top-32
            right-0
            h-80
            w-80
            rounded-full
            bg-pink-500/20
            blur-[120px]
          "
        />




        <div
          className="
            relative
            z-10
          "
        >


          {/* Header */}

          <header
            className="
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-6
            "
          >


            <div>

              <p
                className="
                  text-sm
                  text-pink-400
                  font-medium
                "
              >
                AI Interview Simulator
              </p>


              <h2
                className="
                  mt-2
                  text-3xl
                  md:text-4xl
                  font-black
                  text-white
                "
              >
                Real-Time AI Feedback Engine
              </h2>


              <p
                className="
                  mt-3
                  max-w-2xl
                  text-gray-400
                  leading-relaxed
                "
              >
                Watch how MockMate analyzes answers,
                evaluates communication, and provides
                actionable interview improvement.
              </p>


            </div>



            <div
              className="
                px-4
                py-2
                rounded-full
                bg-pink-500/10
                border
                border-pink-500/20
                text-pink-400
                text-sm
              "
            >

              Live Analysis

            </div>



          </header>







          {/* Dashboard */}

          <div
            className="
              mt-10
              grid
              lg:grid-cols-2
              gap-8
            "
          >




            {/* Interview Window */}


            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-black/20
                p-6
              "
            >


              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-6
                "
              >

                <p
                  className="
                    text-white
                    font-semibold
                  "
                >
                  Frontend Developer Interview
                </p>


                <span
                  className="
                    text-xs
                    text-pink-400
                    px-3
                    py-1
                    rounded-full
                    bg-pink-500/10
                  "
                >
                  Question 4/10
                </span>


              </div>





              <div
                className="
                  rounded-xl
                  bg-white/5
                  border
                  border-white/10
                  p-5
                "
              >

                <p
                  className="
                    text-xs
                    text-gray-400
                    mb-2
                  "
                >
                  Interviewer
                </p>


                <p
                  className="
                    text-gray-200
                    leading-relaxed
                  "
                >
                  Explain how React handles reconciliation
                  and why virtual DOM improves performance.
                </p>


              </div>






              <div
                className="
                  mt-5
                  rounded-xl
                  border
                  border-white/10
                  bg-pink-500/5
                  p-5
                "
              >

                <p
                  className="
                    text-xs
                    text-pink-400
                    mb-2
                  "
                >
                  AI Feedback
                </p>


                <p
                  className="
                    text-gray-300
                    text-sm
                    leading-relaxed
                  "
                >
                  Strong explanation with good React
                  fundamentals. Improve explanation of
                  diffing algorithm details.
                </p>


              </div>



            </div>









            {/* Score Panel */}


            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-black/20
                p-6
              "
            >



              <h3
                className="
                  text-white
                  font-bold
                  text-xl
                "
              >
                Performance Analysis
              </h3>




              <div
                className="
                  mt-8
                  space-y-6
                "
              >

                <Progress
                  label="Communication"
                  value={85}
                />


                <Progress
                  label="Technical Depth"
                  value={78}
                />


                <Progress
                  label="Confidence"
                  value={92}
                />

              </div>





              <div
                className="
                  mt-10
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  bg-pink-500/10
                  border
                  border-pink-500/20
                  p-5
                "
              >

                <span
                  className="
                    text-gray-300
                  "
                >
                  Overall Score
                </span>


                <span
                  className="
                    text-3xl
                    font-black
                    text-pink-400
                  "
                >
                  85%
                </span>


              </div>



            </div>



          </div>


        </div>


      </article>


    </section>

  );
}







function Progress({label,value}) {

  return (

    <div>

      <div
        className="
          flex
          justify-between
          text-sm
          text-gray-400
        "
      >

        <span>
          {label}
        </span>


        <span>
          {value}%
        </span>


      </div>




      <div
        className="
          mt-3
          h-2
          rounded-full
          bg-white/10
          overflow-hidden
        "
      >

        <div
          className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-pink-500
            to-rose-500
            transition-all
          "
          style={{
            width:`${value}%`
          }}
        />

      </div>


    </div>

  );
}