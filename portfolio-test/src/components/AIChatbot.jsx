import { useState } from "react";
import { motion } from "framer-motion";
import { FaRobot, FaPaperPlane, FaTimes } from "react-icons/fa";


function AIChatbot() {


  const [open,setOpen] = useState(false);

  const [messages,setMessages] = useState([
    {
      sender:"bot",
      text:"👋 Welcome to Sanket's Portfolio! I am your AI assistant. Ask me about skills, projects or hiring."
    }
  ]);


  const [input,setInput] = useState("");



  const sendMessage = () => {


    if(!input.trim()) return;


    let userMessage = input.toLowerCase();


    setMessages(prev=>[
      ...prev,
      {
        sender:"user",
        text:input
      }
    ]);



    let reply="";


    if(userMessage.includes("hire") || userMessage.includes("contact"))
    {

      reply=
      "🚀 Sanket is available for freelance projects and Java Full Stack opportunities. You can contact him for website development and software projects.";

    }


    else if(userMessage.includes("skill"))
    {

      reply=
      "💻 Skills: Java, Spring Boot, REST APIs, React, JavaScript, MySQL, Git, Docker and Cloud basics.";

    }


    else if(userMessage.includes("project"))
    {

      reply=
      "🔥 Projects include AI Bug Tracking System, Enterprise Project Tracker, AI Expense Tracker and Business Websites.";

    }


    else if(userMessage.includes("experience"))
    {

      reply=
      "👨‍💻 Sanket has experience with Java Full Stack Development, Spring Boot and building modern web applications.";

    }


    else
    {

      reply=
      "I can help you with Sanket's Skills, Projects, Experience and Hiring information.";

    }



    setTimeout(()=>{

      setMessages(prev=>[
        ...prev,
        {
          sender:"bot",
          text:reply
        }
      ])

    },700);



    setInput("");

  };




  return (


    <>


    {

      open &&

      <motion.div

      initial={{
        opacity:0,
        y:50
      }}

      animate={{
        opacity:1,
        y:0
      }}

      className="
      fixed
      bottom-24
      right-6
      w-80
      bg-[#020617]
      border
      border-cyan-400
      rounded-3xl
      shadow-xl
      z-50
      overflow-hidden
      "

      >


        <div className="
        bg-cyan-400
        text-black
        p-4
        flex
        justify-between
        items-center
        font-bold
        ">

          AI Assistant 🤖

          <FaTimes
          onClick={()=>setOpen(false)}
          className="cursor-pointer"
          />

        </div>



        <div className="
        h-72
        overflow-y-auto
        p-4
        space-y-3
        ">


        {
          messages.map((msg,index)=>(

            <div
            key={index}
            className={`
            p-3
            rounded-xl
            text-sm
            ${
              msg.sender==="bot"
              ?
              "bg-white/10 text-gray-200"
              :
              "bg-cyan-400 text-black"
            }
            `}
            >

              {msg.text}

            </div>

          ))
        }


        </div>



        <div className="
        flex
        p-3
        gap-2
        ">


          <input

          value={input}

          onChange={(e)=>setInput(e.target.value)}

          placeholder="Ask about Sanket..."

          className="
          flex-1
          bg-white/10
          rounded-xl
          px-3
          outline-none
          "

          />


          <button

          onClick={sendMessage}

          className="
          bg-cyan-400
          text-black
          p-3
          rounded-xl
          "

          >

            <FaPaperPlane/>

          </button>


        </div>



      </motion.div>


    }




    <motion.button

    whileHover={{
      scale:1.1
    }}

    onClick={()=>setOpen(!open)}

    className="
    fixed
    bottom-6
    right-6
    w-16
    h-16
    rounded-full
    bg-cyan-400
    text-black
    flex
    items-center
    justify-center
    text-3xl
    shadow-lg
    z-50
    "

    >

      <FaRobot/>

    </motion.button>



    </>

  )

}


export default AIChatbot;