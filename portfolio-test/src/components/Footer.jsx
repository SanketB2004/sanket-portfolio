import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp
} from "react-icons/fa";


function Footer() {


  return (

    <footer
      className="
      bg-[#020617]
      border-t
      border-cyan-500/20
      py-12
      px-8
      "
    >


      <div className="max-w-7xl mx-auto">


        <motion.div

        initial={{
          opacity:0,
          y:40
        }}

        whileInView={{
          opacity:1,
          y:0
        }}

        className="
        grid
        md:grid-cols-3
        gap-10
        "
        >



          {/* Brand */}


          <div>

            <h2 className="
            text-3xl
            font-bold
            ">

              Sanket <span className="text-cyan-400">
              Bhosale
              </span>

            </h2>


            <p className="
            text-gray-400
            mt-4
            leading-7
            ">

              Java Full Stack Developer |
              React Developer |
              Freelance Web Developer

            </p>


          </div>




          {/* Navigation */}


          <div>


            <h3 className="
            text-xl
            font-bold
            mb-5
            ">

              Quick Links

            </h3>


            <div className="
            space-y-3
            text-gray-400
            ">


              <p className="hover:text-cyan-400 cursor-pointer">
                Home
              </p>


              <p className="hover:text-cyan-400 cursor-pointer">
                About
              </p>


              <p className="hover:text-cyan-400 cursor-pointer">
                Projects
              </p>


              <p className="hover:text-cyan-400 cursor-pointer">
                Contact
              </p>


            </div>


          </div>





          {/* Social */}


          <div>


            <h3 className="
            text-xl
            font-bold
            mb-5
            ">

              Connect

            </h3>



            <div className="
            flex
            gap-5
            text-3xl
            ">


              <FaGithub
              className="
              hover:text-cyan-400
              cursor-pointer
              duration-300
              "
              />


              <FaLinkedin
              className="
              hover:text-cyan-400
              cursor-pointer
              duration-300
              "
              />


              <FaEnvelope
              className="
              hover:text-cyan-400
              cursor-pointer
              duration-300
              "
              />


            </div>


          </div>



        </motion.div>





        <div className="
        border-t
        border-gray-800
        mt-10
        pt-8
        flex
        justify-between
        items-center
        text-gray-500
        ">


          <p>

          © 2026 Sanket Bhosale. All Rights Reserved.

          </p>



          <motion.button

          whileHover={{
            y:-5
          }}

          className="
          bg-cyan-400
          text-black
          p-3
          rounded-full
          "

          >

            <FaArrowUp/>

          </motion.button>



        </div>



      </div>


    </footer>

  )

}


export default Footer;