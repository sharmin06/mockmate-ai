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
    { name: "Mon", score: 55 },
    { name: "Tue", score: 65 },
    { name: "Wed", score: 72 },
    { name: "Thu", score: 82 },
    { name: "Fri", score: 91 },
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


      {/* Background Effects */}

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
          right-20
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
          py-20
          grid
          lg:grid-cols-2
          gap-14
          items-center
          w-full
        "
      >



        {/* LEFT CONTENT */}


        <article className="space-y-7">


          {/* Logo */}

          <div>

            <img
              src="/logo.png"
              alt="MockMate Logo"
              className="
                w-20
                h-20
                object-contain
              "
            />

          </div>



          <h1
            className="
              text-5xl
              md:text-6xl
              font-black
              leading-[1.05]
              text-white
            "
          >

            Prepare Smarter.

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

              Perform Better With AI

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

            Simulate real-world interviews with AI,
            receive detailed performance insights,
            and build the confidence needed to land
            your dream role.

          </p>



          <div
            className="
              flex
              flex-wrap
              gap-4
            "
          >


            <button
              onClick={() => router.push("/register")}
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
              onClick={() =>
                document
                .getElementById("how-it-works")
                ?.scrollIntoView({
                  behavior:"smooth"
                })
              }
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







        {/* DASHBOARD */}



        <article className="relative">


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
              bg-[#181118]/90
              backdrop-blur-2xl
              p-6
              shadow-2xl
            "
          >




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
                    uppercase
                    tracking-widest
                    text-gray-500
                  "
                >
                  MockMate Experience
                </p>


                <h3
                  className="
                    text-white
                    font-semibold
                    mt-1
                  "
                >

                  AI Interview Analytics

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





            {/* Chart */}


            <div
              className="
                mt-6
                rounded-2xl
                border
                border-white/10
                bg-black/30
                p-5
              "
            >


              <div
                className="
                  flex
                  justify-between
                  items-center
                  mb-5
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


                  <h4
                    className="
                      text-3xl
                      font-black
                      text-white
                      mt-2
                    "
                  >

                    91%

                  </h4>

                </div>



                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    bg-pink-500/10
                    border
                    border-pink-500/20
                    text-pink-400
                  "
                >

                  Improving

                </span>


              </div>





              <div className="h-52 w-full">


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
                      domain={[0,100]}
                    />


                    <Tooltip
                      contentStyle={{
                        background:"#181118",
                        border:"1px solid rgba(255,255,255,.1)",
                        borderRadius:"12px",
                        color:"white"
                      }}
                    />



                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#ec4899"
                      strokeWidth={4}
                      dot={{
                        r:5,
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
                .map(
                  ([title,value],index)=>(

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

                      {title}

                    </p>


                    <p
                      className="
                        text-white
                        font-bold
                        mt-1
                      "
                    >

                      {value}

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