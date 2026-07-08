import { motion } from "framer-motion";
import { FaGraduationCap, FaCode, FaLaptopCode } from "react-icons/fa";

function About() {

  const cards = [
    {
      icon: <FaGraduationCap />,
      title: "Education",
      desc: "Computer Science Graduate"
    },
    {
      icon: <FaCode />,
      title: "Development",
      desc: "Java Full Stack Developer"
    },
    {
      icon: <FaLaptopCode />,
      title: "Freelancing",
      desc: "Building Modern Websites"
    }
  ];


  return (
    <section
      id="about"
      className="bg-[#030712] py-24 px-8"
    >

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.h2
          initial={{opacity:0,y:50}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.8}}
          className="text-5xl font-bold text-center mb-16"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>


        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* Text */}

          <motion.div
            initial={{opacity:0,x:-50}}
            whileInView={{opacity:1,x:0}}
            transition={{duration:0.8}}
          >

            <p className="text-gray-300 text-lg leading-8">

              I am Sanket Bhosale, a Computer Science Graduate
              and Java Full Stack Developer passionate about
              building scalable backend applications and modern
              web experiences.

              <br/><br/>

              I specialize in Java, Spring Boot, REST APIs,
              React and database technologies. Along with
              development, I also provide freelance web
              development services to help businesses build
              their online presence.

            </p>


            <button className="mt-8 bg-cyan-500 px-7 py-3 rounded-xl hover:scale-105 duration-300">
              Know More
            </button>


          </motion.div>



          {/* Cards */}

          <div className="grid gap-6">

            {
              cards.map((card,index)=>(

                <motion.div

                key={index}

                initial={{
                  opacity:0,
                  x:50
                }}

                whileInView={{
                  opacity:1,
                  x:0
                }}

                transition={{
                  duration:0.5,
                  delay:index*0.2
                }}

                whileHover={{
                  scale:1.05
                }}

                className="
                flex items-center gap-5
                bg-white/5
                border border-cyan-500/20
                backdrop-blur-lg
                rounded-2xl
                p-6
                "

                >

                  <div className="text-4xl text-cyan-400">
                    {card.icon}
                  </div>

                  <div>

                    <h3 className="text-xl font-bold">
                      {card.title}
                    </h3>

                    <p className="text-gray-400">
                      {card.desc}
                    </p>

                  </div>


                </motion.div>

              ))
            }

          </div>


        </div>

      </div>


    </section>
  )
}

export default About;