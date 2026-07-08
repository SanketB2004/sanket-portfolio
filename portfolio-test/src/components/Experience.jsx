import { motion } from "framer-motion";
import { FaBriefcase, FaCode } from "react-icons/fa";


function Experience() {


  const experience = [

    {
      year:"2025 - Present",
      role:"Java Full Stack Developer Intern",
      company:"Software Development Internship",
      desc:"Worked on Java, Spring Boot, REST APIs, database integration and frontend development using React."
    },

    {
      year:"2025",
      role:"Full Stack Projects Developer",
      company:"Personal Projects",
      desc:"Built scalable full stack applications with authentication, CRUD operations and modern UI."
    },

    {
      year:"2026",
      role:"Freelance Web Developer",
      company:"Independent Developer",
      desc:"Creating modern business websites and web solutions for clients."
    }

  ];



  return (

    <section
      id="experience"
      className="bg-[#030712] py-24 px-8"
    >


      <div className="max-w-5xl mx-auto">


        <motion.h2

        initial={{
          opacity:0,
          y:50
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
        mb-20
        "
        >

          My <span className="text-cyan-400">
            Experience
          </span>

        </motion.h2>




        <div className="relative border-l-2 border-cyan-400 ml-5">


        {
          experience.map((item,index)=>(


            <motion.div

            key={index}

            initial={{
              opacity:0,
              x:-50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:0.6,
              delay:index*0.2
            }}


            className="
            mb-12
            ml-8
            bg-white/5
            backdrop-blur-xl
            border
            border-cyan-500/20
            rounded-2xl
            p-7
            ">


              <div className="
              absolute
              -left-5
              bg-cyan-400
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              text-black
              ">

                <FaBriefcase />

              </div>



              <p className="
              text-cyan-400
              font-semibold
              ">

                {item.year}

              </p>



              <h3 className="
              text-2xl
              font-bold
              mt-2
              ">

                {item.role}

              </h3>



              <h4 className="
              text-gray-300
              mt-1
              ">

                {item.company}

              </h4>



              <p className="
              text-gray-400
              mt-4
              leading-7
              ">

                {item.desc}

              </p>


            </motion.div>


          ))
        }


        </div>


      </div>


    </section>

  )

}


export default Experience;