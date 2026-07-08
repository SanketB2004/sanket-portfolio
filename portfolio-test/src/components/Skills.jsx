import { motion } from "framer-motion";

import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaDocker,
  FaCloud
} from "react-icons/fa";

import {
  SiSpringboot,
  SiJavascript,
  SiMysql
} from "react-icons/si";


function Skills() {


  const skills = [

    {
      icon: <FaJava />,
      name: "Java",
      level: "90%"
    },

    {
      icon: <SiSpringboot />,
      name: "Spring Boot",
      level: "85%"
    },

    {
      icon: <FaReact />,
      name: "React JS",
      level: "80%"
    },

    {
      icon: <SiJavascript />,
      name: "JavaScript",
      level: "75%"
    },

    {
      icon: <SiMysql />,
      name: "MySQL",
      level: "85%"
    },

    {
      icon: <FaGitAlt />,
      name: "Git & GitHub",
      level: "85%"
    },

    {
      icon: <FaDocker />,
      name: "Docker",
      level: "70%"
    },

    {
      icon: <FaCloud />,
      name: "AWS Cloud",
      level: "65%"
    }

  ];



  return (

    <section
      id="skills"
      className="
      bg-[#030712]
      py-24
      px-8
      "
    >


      <div className="max-w-7xl mx-auto">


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

          My 
          <span className="text-cyan-400">
            Skills
          </span>

        </motion.h2>





        <div className="
        grid
        md:grid-cols-4
        gap-8
        ">


        {
          skills.map((skill,index)=>(


            <motion.div


            key={index}


            initial={{
              opacity:0,
              scale:0.8
            }}


            whileInView={{
              opacity:1,
              scale:1
            }}


            transition={{
              delay:index*0.1
            }}


            whileHover={{
              y:-10,
              scale:1.05
            }}


            className="
            bg-white/5
            border
            border-cyan-500/20
            backdrop-blur-xl
            rounded-3xl
            p-8
            text-center
            "

            >



              <div className="
              text-5xl
              text-cyan-400
              flex
              justify-center
              mb-5
              ">

                {skill.icon}

              </div>





              <h3 className="
              text-xl
              font-bold
              mb-4
              ">

                {skill.name}

              </h3>





              <div className="
              w-full
              bg-gray-700
              h-2
              rounded-full
              ">


                <motion.div

                initial={{
                  width:0
                }}

                whileInView={{
                  width:skill.level
                }}

                transition={{
                  duration:1
                }}

                className="
                bg-cyan-400
                h-2
                rounded-full
                "

                >

                </motion.div>


              </div>




              <p className="
              text-gray-400
              mt-3
              ">

                {skill.level}

              </p>



            </motion.div>


          ))
        }


        </div>


      </div>


    </section>

  );

}


export default Skills;