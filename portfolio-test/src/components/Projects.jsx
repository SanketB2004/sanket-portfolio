import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";


function Projects() {


  const projects = [

    {
      title:"AI Powered Bug Tracking System",
      desc:"Enterprise level bug management system with AI assistance, user roles, issue tracking and analytics.",
      tech:[
        "Java",
        "Spring Boot",
        "React",
        "MySQL",
        "AI"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"Enterprise Project Tracker",
      desc:"Project management platform to track employee tasks, commits and project progress.",
      tech:[
        "Spring Boot",
        "React",
        "REST API",
        "Database"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"AI Expense Tracker",
      desc:"Smart expense management application with analytics and intelligent insights.",
      tech:[
        "Java",
        "Spring Boot",
        "React",
        "AI"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"Business Website",
      desc:"Modern responsive website developed for freelance client with premium UI.",
      tech:[
        "React",
        "Tailwind CSS",
        "JavaScript"
      ],
      github:"#",
      demo:"#"
    }


  ];



  return (

    <section
      id="projects"
      className="bg-[#030712] py-24 px-8"
    >


      <div className="max-w-7xl mx-auto">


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
        mb-16
        "
        >

          Featured <span className="text-cyan-400">
            Projects
          </span>

        </motion.h2>



        <div className="
        grid
        md:grid-cols-2
        gap-10
        ">



        {
          projects.map((project,index)=>(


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
              scale:1.03,
              rotateX:5
            }}


            className="
            bg-white/5
            backdrop-blur-xl
            border
            border-cyan-500/20
            rounded-3xl
            p-8
            hover:border-cyan-400
            duration-300
            ">


              <h3 className="
              text-2xl
              font-bold
              mb-4
              ">

                {project.title}

              </h3>



              <p className="
              text-gray-400
              leading-7
              mb-6
              ">

                {project.desc}

              </p>



              <div className="
              flex
              flex-wrap
              gap-3
              mb-7
              ">


              {
                project.tech.map((item,i)=>(

                  <span

                  key={i}

                  className="
                  px-4
                  py-1
                  rounded-full
                  bg-cyan-500/10
                  text-cyan-400
                  text-sm
                  "
                  >

                    {item}

                  </span>

                ))
              }


              </div>



              <div className="
              flex
              gap-5
              ">


                <a
                href={project.github}
                className="
                flex
                items-center
                gap-2
                border
                border-cyan-400
                px-5
                py-2
                rounded-xl
                hover:bg-cyan-400
                hover:text-black
                duration-300
                "
                >

                  <FaGithub/>
                  GitHub

                </a>



                <a
                href={project.demo}
                className="
                flex
                items-center
                gap-2
                bg-cyan-400
                text-black
                px-5
                py-2
                rounded-xl
                "
                >

                  <FaExternalLinkAlt/>
                  Live Demo

                </a>


              </div>



            </motion.div>


          ))
        }



        </div>


      </div>


    </section>

  )

}


export default Projects;