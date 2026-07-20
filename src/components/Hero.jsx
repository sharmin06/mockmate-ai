"use client";

import { useRouter } from "next/navigation";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";


export default function Hero() {


  const router = useRouter();


  const data = [
    {name:"Mon",score:55},
    {name:"Tue",score:65},
    {name:"Wed",score:72},
    {name:"Thu",score:82},
    {name:"Fri",score:91},
  ];



  return (

    <header
      className="
        relative
        min-h-[760px]
        flex
        items-center
        overflow-hidden
        bg-[#0F0A0D]
      "
    >



      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.18),transparent_35%)]
        "
      />


      <div
        className="
          absolute
          right-1/4
          top-20
          h-[500px]
          w-[500px]
          rounded-full
          bg-pink-600/10
          blur-[160px]
        "
      />






      <section
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          grid
          lg:grid-cols-2
          gap-14
          items-center
          w-full
        "
      >







        {/* LEFT SIDE */}



        <article
          className="
            space-y-7
          "
        >



          <h1
            className="
              text-5xl
              md:text-6xl
              font-black
              leading-[1.05]
              text-white
            "
          >

            Master Interviews

            <span
              className="
                block
                bg-gradient-to-r
                from-pink-400
                to-rose-500
                bg-clip-text
                text-transparent
              "
            >

              With AI Confidence

            </span>


          </h1>






          <p
            className="
              max-w-xl
              text-lg
              leading-relaxed
              text-gray-400
            "
          >

            Practice realistic interviews, receive intelligent AI feedback,
            and improve your technical skills and communication before your
            real interview.


          </p>








          <div
            className="
              flex
              flex-wrap
              gap-4
            "
          >


            <button

              onClick={()=>router.push("/register")}

              className="
                px-8
                py-4
                rounded-xl
                bg-gradient-to-r
                from-pink-600
                to-rose-500
                text-white
                font-semibold
                shadow-xl
                shadow-pink-500/20
                hover:scale-105
                transition
              "
            >

              Start First Interview

            </button>


<button

  onClick={() => {
    document
      .getElementById("how-it-works")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }}

  className="
    px-8
    py-4
    rounded-xl
    bg-white/[0.05]
    border
    border-white/10
    text-white
    hover:bg-white/10
    transition
  "
>

  Explore How It Works

</button>



        


          </div>



        </article>












        {/* RIGHT SIDE DASHBOARD */}



        <article
          className="
            relative
          "
        >



          <div
            className="
              absolute
              inset-0
              bg-pink-500/20
              blur-[120px]
              rounded-full
            "
          />







          <div
            className="
              relative
              rounded-[2.5rem]
              border
              border-white/10
              bg-[#181118]/80
              backdrop-blur-2xl
              p-6
              shadow-2xl
            "
          >






            {/* Dashboard Header */}


            <div
              className="
                flex
                justify-between
                items-center
              "
            >

              <div>

                <p
                  className="
                    text-xs
                    tracking-widest
                    uppercase
                    text-gray-500
                  "
                >
                  MockMate Experience
                </p>


                <h3
                  className="
                    mt-1
                    text-white
                    font-semibold
                  "
                >
                  Your AI Interview Dashboard
                </h3>


              </div>




              <div
                className="
                  h-10
                  w-10
                  rounded-xl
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

                AI

              </div>


            </div>









            {/* Dashboard Preview Description */}


            <div
              className="
                mt-6
                rounded-2xl
                bg-black/30
                border
                border-white/10
                p-5
              "
            >


              <p
                className="
                  text-sm
                  text-gray-400
                  leading-relaxed
                "
              >

                This is how your preparation journey will look
                after starting with MockMate. Track your improvement,
                analyze performance, and become interview ready.

              </p>


            </div>









            {/* Analytics */}



            <div
              className="
                mt-6
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                p-4
              "
            >



              <div
                className="
                  flex
                  justify-between
                  items-center
                  mb-4
                "
              >

                <div>


                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-widest
                      text-gray-500
                    "
                  >
                    Interview Performance
                  </p>



                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      mt-2
                    "
                  >

                    <h4
                      className="
                        text-3xl
                        font-black
                        text-white
                      "
                    >
                      91%
                    </h4>


                    <span
                      className="
                        text-xs
                        px-3
                        py-1
                        rounded-full
                        bg-pink-500/10
                        border
                        border-pink-500/20
                        text-pink-400
                      "
                    >

                      Improving

                    </span>


                  </div>


                </div>


              </div>








              <div
                className="
                  h-44
                "
              >

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <LineChart data={data}>


                    <XAxis
                      dataKey="name"
                      hide
                    />


                    <YAxis
                      hide
                    />


                    <Tooltip/>


                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#ec4899"
                      strokeWidth={4}
                      dot={{
                        r:4,
                        fill:"#ec4899"
                      }}
                    />


                  </LineChart>


                </ResponsiveContainer>


              </div>




            </div>









            {/* Metrics */}


            <div
              className="
                grid
                grid-cols-3
                gap-3
                mt-5
              "
            >


              {
                [
                  ["Confidence","92%"],
                  ["Clarity","87%"],
                  ["Accuracy","95%"]
                ]
                .map((item,index)=>(


                  <div
                    key={index}
                    className="
                      rounded-xl
                      bg-black/30
                      border
                      border-white/10
                      p-3
                    "
                  >

                    <p
                      className="
                        text-xs
                        text-gray-500
                      "
                    >
                      {item[0]}
                    </p>


                    <p
                      className="
                        mt-1
                        text-white
                        font-bold
                      "
                    >
                      {item[1]}
                    </p>


                  </div>


                ))
              }


            </div>






          </div>




        </article>




      </section>


    </header>

  );

}