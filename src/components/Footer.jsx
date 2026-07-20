export default function Footer() {

  return (

    <footer
      className="
        border-t
        border-white/10
        py-12
        mt-10
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-6
        "
      >


        <div>

          <h3
            className="
              text-xl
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
              mt-2
              text-sm
              text-gray-400
            "
          >

            AI powered interview preparation platform.

          </p>


        </div>




        <p
          className="
            text-sm
            text-gray-500
          "
        >

          © {new Date().getFullYear()} MockMate.
          All rights reserved.

        </p>



      </div>


    </footer>

  );

}