import { motion } from "framer-motion";
import { FaCode, FaExternalLinkAlt } from "react-icons/fa";


function CodingProfiles() {


  const profiles = [

    {
      name:"LeetCode",
      icon:<FaCode />,
      problems:"300+ Problems Solved",
      desc:"Practicing Data Structures & Algorithms regularly.",
      link:"https://leetcode.com/"
    },


    {
      name:"GeeksforGeeks",
      icon:<FaCode />,
      problems:"100+ Problems Solved",
      desc:"Improving coding skills through competitive programming.",
      link:"https://www.geeksforgeeks.org/"
    }


  ];



  return (

    <section
      id="coding"
      className="bg-[#030712] py-24 px-8"
    >


      <div className="max-w-6xl mx-auto">


        <motion.h2

        initial={{
          opacity:0,
          y:40
        }}

        whileInView={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.8
        }}

        className="
        text-5xl
        font-bold
        text-center
        mb-16
        "
        >

          Coding <span className="text-cyan-400">
          Profiles
          </span>

        </motion.h2>



        <div className="
        grid
        md:grid-cols-2
        gap-10
        ">


        {
          profiles.map((profile,index)=>(


            <motion.div

            key={index}

            initial={{
              opacity:0,
              y:60
            }}

            whileInView={{
              opacity:1,
              y:0
            }}

            transition={{
              delay:index*0.2
            }}

            whileHover={{
              scale:1.05,
              y:-10
            }}

            className="
            bg-white/5
            border
            border-cyan-500/20
            rounded-3xl
            p-8
            backdrop-blur-xl
            ">


              <div className="
              text-5xl
              text-cyan-400
              mb-5
              ">

                {profile.icon}

              </div>



              <h3 className="
              text-3xl
              font-bold
              ">

                {profile.name}

              </h3>



              <p className="
              text-cyan-400
              text-xl
              mt-4
              ">

                {profile.problems}

              </p>



              <p className="
              text-gray-400
              mt-4
              leading-7
              ">

                {profile.desc}

              </p>




              <a

              href={profile.link}

              target="_blank"

              className="
              inline-flex
              items-center
              gap-3
              mt-7
              bg-cyan-400
              text-black
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:scale-105
              duration-300
              "

              >

                Visit Profile
                <FaExternalLinkAlt/>

              </a>



            </motion.div>


          ))
        }


        </div>


      </div>


    </section>

  )

}


export default CodingProfiles;