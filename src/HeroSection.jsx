import React from 'react'
import { motion } from 'framer-motion'
import { BsDropletFill } from "react-icons/bs";
import { FadeIn , FadeOut  } from './Animation';



const HeroSection = () => {
  return (
    <div className='py-30 flex flex-col md:flex-row justify-center items-center gap-10 md:gap-30'>
      {/* Left Container */}

         <div className='flex flex-col md:gap-2' >
               
               <FadeOut>
              <p className="text-[3vw] text-center md:text-left text-white font-bold ">Hello !</p>
               </FadeOut>

               <FadeIn>
              <p className="text-xl md:text-3xl font-bold px-10 md:px-0 mb-2">I'm Mohammed Zakaria </p>
              </FadeIn>

              <FadeOut>
             <p className="text-md md:text-2xl font-semibold text-white/80 text-center md:text-left ">Building Modern, Scalable, <br/>and Interactive Web Applications </p>
              </FadeOut>
                  
              <FadeIn>
              <p className="text-sm text-center md:text-left md:text-xl font-light mb-2 text-gray-400 ">
                I build responsive, modern web applications<br/>
                That run smoothly and deliver great results <br/>
                From frontend interfaces to backend systems <br/>
                Creating solutions that satisfy all clients
   
              </p>
               </FadeIn>

               <FadeOut>
              <div className="flex gap-4">
                 <button className="bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 transition">
                   Got a project?
                </button>

               <button className="border border-orange-500 px-4 py-2 rounded-lg hover:bg-orange-500 transition">
                  My Resume
              </button>
           </div>
            </FadeOut>

         </div>
        

       {/* Right Container */}
        <BsDropletFill className='absolute hidden md:block top-40 right-40 text-6xl text-yellow-500  -rotate-150'/>
       <motion.div 
       initial={{ opacity: 0, y: 80 }} 
       whileInView={{ opacity: 1, y: 0 }} 
       transition={{ duration: 3 }} 
       viewport={{ once: true }}
       className="relative flex justify-center">
        
          {/* Glow Circle */}
          <div className="absolute -left-10 top-7  text-orange-400 text-7xl  animate-pulse"> &lt;</div>
          
          <div className="absolute w-70 h-70 bg-orange-400 rounded-full blur-3xl opacity-50"></div>

          {/* Border Circle */}
          <div className="absolute w-[320px] z-10 h-80 border-10  border-orange-500  rounded-full opacity-70 "></div>
          <div className="absolute w-[320px] z-10 h-80 border-10 border-dashed border-green-800 animate-spin rounded-full opacity-70 "></div>

          {/* Image */}
          <img
            src="/zakaria.png"
            alt="profile"
            className="relative w-80 h-78  rounded-full brightness-50 animate-pulse "
          />
          <div className="absolute -right-8 bottom-10 text-orange-500 text-7xl animate-pulse"> &gt;</div>
        </motion.div>

    </div>
  )
}

export default HeroSection
