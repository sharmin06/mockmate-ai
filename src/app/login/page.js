"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const handleLogin = async (e) => {

    e.preventDefault();

    if (loading) return;

    setError("");


    const normalizedEmail = email.trim().toLowerCase();


    if (!normalizedEmail || !password) {

      setError("Please fill in all fields");
      return;

    }


    setLoading(true);


    try {

      const res = await fetch("/api/login", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: normalizedEmail,
          password,
        }),

      });



      const data = await res.json();


      console.log("LOGIN RESPONSE:", data);



      if (!res.ok || !data.success) {

        setError(
          data.message || "Invalid credentials"
        );

        return;

      }



      /*
        Cookie is handled by backend:
        mockmate_token (HttpOnly)

        Only store safe user information.
      */

      if (data.user) {

        localStorage.setItem(
          "mockmate_user",
          JSON.stringify(data.user)
        );

      }



      router.replace("/dashboard");

      router.refresh();



    } catch (error) {


      console.error(
        "Login error:",
        error
      );


      setError(
        "Something went wrong. Please try again."
      );


    } finally {

      setLoading(false);

    }

  };



  return (

    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-[#0F0A0D]
        text-white
        px-6
        relative
        overflow-hidden
      "
    >


      <div className="
        absolute
        inset-0
        pointer-events-none
      ">

        <div
          className="
            absolute
            top-[-200px]
            left-1/2
            w-[500px]
            h-[500px]
            -translate-x-1/2
            bg-pink-600
            blur-[180px]
            opacity-20
          "
        />

      </div>



      <div className="
        relative
        w-full
        max-w-md
      ">


        <div
          className="
            rounded-2xl
            border
            border-white/10
            bg-[#181118]
            p-8
            shadow-2xl
            backdrop-blur-xl
          "
        >



          <div className="text-center">


            <h1 className="
              text-3xl
              font-bold
              text-white
            ">
              Welcome back
            </h1>


            <p className="
              text-gray-400
              text-sm
              mt-2
            ">
              Sign in to continue your interview preparation
            </p>


          </div>





          <form
            onSubmit={handleLogin}
            className="
              mt-8
              space-y-4
            "
          >



            <div>

              <label className="
                text-xs
                text-gray-400
              ">
                Email
              </label>


              <input

                required

                type="email"

                autoComplete="email"

                value={email}

                onChange={(e)=>setEmail(e.target.value)}

                placeholder="you@example.com"

                className="
                  w-full
                  mt-1
                  px-4
                  py-3
                  rounded-xl
                  bg-black/30
                  border
                  border-white/10
                  outline-none
                  focus:border-pink-500
                  focus:ring-2
                  focus:ring-pink-500/20
                  transition
                  text-white
                "

              />


            </div>





            <div>


              <label className="
                text-xs
                text-gray-400
              ">
                Password
              </label>



              <input

                required

                type="password"

                autoComplete="current-password"

                value={password}

                onChange={(e)=>setPassword(e.target.value)}

                placeholder="••••••••"


                className="
                  w-full
                  mt-1
                  px-4
                  py-3
                  rounded-xl
                  bg-black/30
                  border
                  border-white/10
                  outline-none
                  focus:border-pink-500
                  focus:ring-2
                  focus:ring-pink-500/20
                  transition
                  text-white
                "

              />


            </div>





            {
              error && (

                <div
                  className="
                    p-3
                    rounded-xl
                    bg-red-500/10
                    border
                    border-red-500/30
                    text-red-300
                    text-sm
                  "
                >

                  {error}

                </div>

              )
            }





            <button

              type="submit"

              disabled={loading}

              className="
                w-full
                py-3
                rounded-xl
                bg-pink-600
                hover:bg-pink-500
                transition
                font-semibold
                disabled:opacity-50
                disabled:cursor-not-allowed
              "

            >

              {
                loading
                ? "Signing you in..."
                : "Login"
              }


            </button>



          </form>





          <p className="
            text-center
            text-sm
            text-gray-500
            mt-6
          ">


            Don't have an account?{" "}


            <button

              onClick={()=>router.push("/register")}

              className="
                text-pink-400
                hover:text-pink-300
              "

            >

              Create one

            </button>


          </p>




        </div>


      </div>


    </main>

  );

}