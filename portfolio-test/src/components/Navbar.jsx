import { useState } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";


function Navbar() {

  const [open,setOpen] = useState(false);


  const links = [
    {
      name:"Home",
      link:"#home"
    },
    {
      name:"About",
      link:"#about"
    },
    {
      name:"Skills",
      link:"#skills"
    },
    {
      name:"Projects",
      link:"#projects"
    },
    {
      name:"Contact",
      link:"#contact"
    }
  ];


  return (

    <header 
    className="
    fixed
    top-0
    left-0
    w-full
    z-50
    bg-black/30
    backdrop-blur-2xl
    border-b
    border-cyan-500/20
    "
    >


      <nav className="
      max-w-7xl
      mx-auto
      flex
      justify-between
      items-center
      px-8
      py-5
      ">


        {/* Logo */}

        <motion.h1

        initial={{
          opacity:0,
          x:-30
        }}

        animate={{
          opacity:1,
          x:0
        }}

        className="
        text-3xl
        font-bold
        cursor-pointer
        "

        >

          Sanket
          <span className="text-cyan-400">
          .
          </span>

        </motion.h1>




        {/* Desktop Menu */}

        <ul className="
        hidden
        md:flex
        gap-8
        text-gray-300
        font-medium
        ">


        {
          links.map((item,index)=>(

            <li key={index}>

              <a

              href={item.link}

              className="
              relative
              hover:text-cyan-400
              duration-300
              group
              "

              >

                {item.name}


                <span className="
                absolute
                left-0
                -bottom-2
                w-0
                h-[2px]
                bg-cyan-400
                group-hover:w-full
                duration-300
                ">


                </span>


              </a>

            </li>

          ))
        }


        </ul>





        {/* Desktop Right */}


        <div className="
        hidden
        md:flex
        items-center
        gap-5
        ">


          <a href="https://github.com/SanketB2004"
          target="_blank">

          <FaGithub
          className="
          text-2xl
          hover:text-cyan-400
          cursor-pointer
          duration-300
          "
          />

          </a>



          <a href="#"
          target="_blank">

          <FaLinkedin
          className="
          text-2xl
          hover:text-cyan-400
          cursor-pointer
          duration-300
          "
          />

          </a>




          <button

          className="
          bg-cyan-400
          text-black
          px-6
          py-2
          rounded-xl
          font-semibold
          shadow-[0_0_25px_#22d3ee]
          hover:scale-105
          duration-300
          "

          >

            Hire Me

          </button>


        </div>






        {/* Mobile Button */}


        <button

        className="
        md:hidden
        text-2xl
        "

        onClick={()=>setOpen(!open)}

        >

        {
          open ?
          <FaTimes/>
          :
          <FaBars/>
        }

        </button>



      </nav>





      {/* Mobile Menu */}


      {
        open &&

        <motion.div

        initial={{
          opacity:0,
          height:0
        }}

        animate={{
          opacity:1,
          height:"auto"
        }}

        className="
        md:hidden
        bg-black/80
        backdrop-blur-xl
        px-8
        py-6
        "

        >


        <ul className="
        space-y-5
        text-gray-300
        ">


        {
          links.map((item,index)=>(

            <li key={index}>

              <a

              onClick={()=>setOpen(false)}

              href={item.link}

              className="
              hover:text-cyan-400
              "

              >

                {item.name}

              </a>


            </li>


          ))
        }


        </ul>


        </motion.div>

      }



    </header>

  )

}


export default Navbar;