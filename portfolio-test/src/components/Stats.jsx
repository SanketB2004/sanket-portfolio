import { motion } from "framer-motion";
import { FaCode, FaGithub, FaLaptopCode, FaBriefcase } from "react-icons/fa";


function Stats() {

  const stats = [
    {
      icon:<FaCode />,
      number:"Java Full Stack",
      title:"Developer"
    },

    {
      icon:<FaLaptopCode />,
      number:"10+",
      title:"Projects Built"
    },

    {
      icon:<FaGithub />,
      number:"Daily",
      title:"GitHub Contribution"
    },

    {
      icon:<FaBriefcase />,
      number:"Available",
      title:"Freelance Work"
    }
  ];


  return (

    <section className="bg-[#030712] py-20 px-8">


      <div className="
      max-w-7xl
      mx-auto
      grid
      md:grid-cols-4
      gap-6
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
          border-cyan-400/20
          rounded-2xl
          p-8
          text-center
          backdrop-blur-xl
          "

          >


            <div className="
            text-cyan-400
            text-4xl
            flex
            justify-center
            mb-5
            ">

              {item.icon}

            </div>


            <h2 className="
            text-xl
            text-white
            font-bold
            ">

              {item.number}

            </h2>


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


    </section>

  );

}


export default Stats;