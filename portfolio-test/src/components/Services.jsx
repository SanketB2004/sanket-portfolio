import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaServer,
  FaMobileAlt,
  FaShoppingCart,
  FaDatabase,
  FaRobot
} from "react-icons/fa";


function Services() {


  const services = [

    {
      icon:<FaLaptopCode />,
      title:"Website Development",
      desc:"Modern responsive websites with premium UI, animations and great user experience."
    },

    {
      icon:<FaServer />,
      title:"Backend Development",
      desc:"Scalable backend applications using Java, Spring Boot and REST APIs."
    },

    {
      icon:<FaMobileAlt />,
      title:"Responsive Design",
      desc:"Mobile friendly websites that work smoothly on every device."
    },

    {
      icon:<FaShoppingCart />,
      title:"E-Commerce Website",
      desc:"Complete online store solutions with secure backend integration."
    },

    {
      icon:<FaDatabase />,
      title:"Database Solutions",
      desc:"Database design and management using MySQL and modern tools."
    },

    {
      icon:<FaRobot />,
      title:"AI Integration",
      desc:"Adding AI chatbot and smart features into modern applications."
    }

  ];



  return (

    <section
      id="services"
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

          My <span className="text-cyan-400">
            Services
          </span>

        </motion.h2>



        <div className="
        grid
        md:grid-cols-3
        gap-8
        ">


        {
          services.map((service,index)=>(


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
              delay:index*0.15
            }}


            whileHover={{
              scale:1.05,
              y:-10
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


              <div className="
              text-5xl
              text-cyan-400
              mb-6
              ">

                {service.icon}

              </div>


              <h3 className="
              text-2xl
              font-bold
              mb-4
              ">

                {service.title}

              </h3>


              <p className="
              text-gray-400
              leading-7
              ">

                {service.desc}

              </p>



            </motion.div>


          ))
        }


        </div>


      </div>


    </section>

  )

}


export default Services;