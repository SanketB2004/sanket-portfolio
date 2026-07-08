import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaPaperPlane } from "react-icons/fa";


function Contact() {


  return (

    <section
      id="contact"
      className="bg-[#030712] py-24 px-8"
    >


      <div className="max-w-6xl mx-auto">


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

          Hire <span className="text-cyan-400">
          Me
          </span>

        </motion.h2>




        <div className="
        grid
        md:grid-cols-2
        gap-10
        ">



          {/* Left Info */}


          <motion.div

          initial={{
            opacity:0,
            x:-50
          }}

          whileInView={{
            opacity:1,
            x:0
          }}

          className="
          bg-white/5
          border
          border-cyan-500/20
          rounded-3xl
          p-8
          backdrop-blur-xl
          "

          >


            <h3 className="
            text-3xl
            font-bold
            mb-6
            ">

              Let's Build Something Amazing 🚀

            </h3>


            <p className="
            text-gray-400
            leading-7
            mb-8
            ">

              I am available for freelance projects,
              Java Full Stack development opportunities
              and building modern web applications.

            </p>



            <div className="space-y-5">


              <div className="
              flex
              items-center
              gap-4
              ">

                <FaEnvelope className="text-cyan-400 text-2xl"/>

                <span>
                  your-email@gmail.com
                </span>

              </div>



              <div className="
              flex
              items-center
              gap-4
              ">

                <FaPhone className="text-cyan-400 text-2xl"/>

                <span>
                  +91 XXXXX XXXXX
                </span>

              </div>



            </div>


          </motion.div>





          {/* Form */}


          <motion.form

          initial={{
            opacity:0,
            x:50
          }}

          whileInView={{
            opacity:1,
            x:0
          }}

          className="
          bg-white/5
          border
          border-cyan-500/20
          rounded-3xl
          p-8
          backdrop-blur-xl
          space-y-5
          "

          >


            <input

            type="text"

            placeholder="Your Name"

            className="
            w-full
            bg-white/10
            rounded-xl
            px-5
            py-4
            outline-none
            "

            />



            <input

            type="email"

            placeholder="Your Email"

            className="
            w-full
            bg-white/10
            rounded-xl
            px-5
            py-4
            outline-none
            "

            />



            <textarea

            rows="5"

            placeholder="Your Message"

            className="
            w-full
            bg-white/10
            rounded-xl
            px-5
            py-4
            outline-none
            "

            />



            <button

            className="
            flex
            items-center
            justify-center
            gap-3
            bg-cyan-400
            text-black
            px-7
            py-4
            rounded-xl
            font-bold
            w-full
            hover:scale-105
            duration-300
            "

            >

              Send Message
              <FaPaperPlane/>

            </button>



          </motion.form>



        </div>


      </div>


    </section>

  )

}


export default Contact;