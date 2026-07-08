import { motion } from "framer-motion";
import { FaGithub, FaCodeBranch, FaUsers, FaLaptopCode } from "react-icons/fa";


function Github() {


  const stats = [
    {
      icon:<FaCodeBranch />,
      value:"20+",
      title:"Repositories"
    },

    {
      icon:<FaUsers />,
      value:"100+",
      title:"GitHub Followers"
    },

    {
      icon:<FaLaptopCode />,
      value:"Daily",
      title:"Coding Activity"
    }

  ];



  return (

    <section
      id="github"
      className="bg-[#030712] py-24 px-8"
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

          GitHub <span className="text-cyan-400">
            Activity
          </span>

        </motion.h2>




        <div className="
        grid
        md:grid-cols-3
        gap-8
        mb-12
        ">


        {
          stats.map((item,index)=>(


            <motion.div

            key={index}

            whileHover={{
              y:-10,
              scale:1.05
            }}

            className="
            bg-white/5
            border
            border-cyan-500/20
            rounded-3xl
            p-8
            text-center
            backdrop-blur-xl
            ">


              <div className="
              text-5xl
              text-cyan-400
              flex
              justify-center
              mb-5
              ">

                {item.icon}

              </div>


              <h3 className="
              text-3xl
              font-bold
              ">

                {item.value}

              </h3>


              <p className="
              text-gray-400
              mt-2
              ">

                {item.title}

              </p>


            </motion.div>


          ))
        }


        </div>




        {/* GitHub Contribution Graph */}


        <motion.div

        initial={{
          opacity:0,
          scale:0.9
        }}

        whileInView={{
          opacity:1,
          scale:1
        }}

        className="
        bg-white/5
        border
        border-cyan-500/20
        rounded-3xl
        p-8
        backdrop-blur-xl
        ">


          <h3 className="
          text-2xl
          font-bold
          mb-6
          text-center
          ">

            Contribution Graph

          </h3>


          <img

          src="https://github-readme-activity-graph.vercel.app/graph?username=SanketB2004&theme=react-dark"

          alt="github graph"

          className="
          w-full
          rounded-xl
          "

          />



          <div className="
          flex
          justify-center
          mt-8
          ">


            <a

            href="https://github.com/SanketB2004"

            target="_blank"

            className="
            flex
            items-center
            gap-3
            bg-cyan-400
            text-black
            px-7
            py-3
            rounded-xl
            font-semibold
            hover:scale-105
            duration-300
            "

            >

              <FaGithub/>
              View GitHub Profile

            </a>


          </div>



        </motion.div>



      </div>


    </section>

  )

}


export default Github;