import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
// import Lottie from "lottie-react";
// import developerAnimation from "../assets/developer.json";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";

function Hero() {

  return (
    <section
      id="home"
      className="
      min-h-screen
      bg-[#030712]
      flex
      items-center
      pt-24
      overflow-hidden
      "
    >


      <div className="
      max-w-7xl
      mx-auto
      grid
      lg:grid-cols-2
      gap-16
      items-center
      px-8
      ">


        {/* LEFT CONTENT */}


        <motion.div

        initial={{
          opacity:0,
          x:-80
        }}

        animate={{
          opacity:1,
          x:0
        }}

        transition={{
          duration:1
        }}

        >


          <p className="
          text-cyan-400
          text-xl
          mb-5
          "
          >

            👋 Welcome To My Portfolio

          </p>




          <h1 className="
          text-6xl
          font-extrabold
          leading-tight
          text-white
          ">

            Hi, I'm

            <br/>


            <span className="
            text-cyan-400
            "
            >

              Sanket Bhosale

            </span>


          </h1>





          <div className="
          text-3xl
          text-gray-300
          mt-6
          h-12
          ">


            <TypeAnimation

            sequence={[

              "Java Full Stack Developer",
              2000,

              "Spring Boot Developer",
              2000,

              "React Developer",
              2000,

              "Freelance Web Developer",
              2000

            ]}

            speed={40}

            repeat={Infinity}

            />


          </div>







          <p className="
          text-gray-400
          text-lg
          leading-8
          mt-8
          max-w-xl
          ">

            Computer Science Graduate passionate about building
            scalable backend applications, modern React websites
            and helping businesses grow through technology.

          </p>






          <div className="
          flex
          gap-5
          mt-10
          ">


            <motion.button

            whileHover={{
              scale:1.08
            }}

            className="
            bg-cyan-400
            text-black
            px-8
            py-3
            rounded-xl
            font-bold
            shadow-[0_0_25px_#22d3ee]
            "

            >

              Hire Me

            </motion.button>





            <motion.button

            whileHover={{
              scale:1.08
            }}

            className="
            border
            border-cyan-400
            text-white
            px-8
            py-3
            rounded-xl
            hover:bg-cyan-400
            hover:text-black
            duration-300
            "

            >

              Resume

            </motion.button>


          </div>



        </motion.div>








        {/* RIGHT ANIMATION */}




        <motion.div


        initial={{
          opacity:0,
          y:80
        }}


        animate={{
          opacity:1,
          y:0
        }}


        transition={{
          duration:1
        }}


        className="
        flex
        justify-center
        "

        >


          <div className="
          w-[420px]
          h-[420px]
          rounded-full
          bg-cyan-400/10
          border
          border-cyan-400/30
          shadow-[0_0_80px_#22d3ee]
          flex
          items-center
          justify-center
          "
          >


            {/* <Lottie

            animationData={developerAnimation}

            loop={true}

            className="
            w-[380px]
            "

            /> */}

            <div className="text-8xl">
👨‍💻
</div>



          </div>


        </motion.div>




      </div>


    </section>

  );

}


export default Hero;