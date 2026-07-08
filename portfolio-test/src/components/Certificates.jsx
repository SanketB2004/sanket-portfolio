import { motion } from "framer-motion";
import { FaCertificate, FaAward } from "react-icons/fa";


function Certificates() {


  const certificates = [

    {
      title:"Java Full Stack Development",
      issuer:"Software Development Training",
      desc:"Core Java, Advanced Java, Spring Boot, REST API and Full Stack Development."
    },


    {
      title:"React Web Development",
      issuer:"Frontend Development",
      desc:"Modern React applications with responsive UI and component based architecture."
    },


    {
      title:"Data Structures & Algorithms",
      issuer:"Coding Practice",
      desc:"Problem solving practice with LeetCode and GeeksforGeeks."
    },


    {
      title:"Cloud & DevOps Basics",
      issuer:"Cloud Learning",
      desc:"Basics of AWS, Docker and deployment workflow."
    }

  ];



  return (

    <section
      id="certificates"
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

        Certificates &
        <span className="text-cyan-400">
        Achievements
        </span>

        </motion.h2>




        <div className="
        grid
        md:grid-cols-2
        gap-8
        ">


        {
          certificates.map((certificate,index)=>(


            <motion.div

            key={index}

            initial={{
              opacity:0,
              x:index%2===0 ? -50:50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:0.6
            }}

            whileHover={{
              scale:1.04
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

                {
                  index===0 ?
                  <FaAward/>
                  :
                  <FaCertificate/>
                }

              </div>



              <h3 className="
              text-2xl
              font-bold
              ">

                {certificate.title}

              </h3>



              <p className="
              text-cyan-400
              mt-2
              ">

                {certificate.issuer}

              </p>



              <p className="
              text-gray-400
              mt-4
              leading-7
              ">

                {certificate.desc}

              </p>



            </motion.div>


          ))
        }


        </div>



      </div>


    </section>

  )

}


export default Certificates;