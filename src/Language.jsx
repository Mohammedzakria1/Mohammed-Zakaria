import React from 'react'
import { FadeIn , FadeOut } from './Animation'

const Language = () => {
  return (
    <div className='flex flex-col md:flex-row  justify-between text-gray-500 bg-[#1F2430] py-3 md:py-8 md:px-10' >

      <div className='flex flex-row justify-evenly gap-[6.5vw] text-[1.5vw] '>
        <FadeIn>
        <p>HTML</p>
        </FadeIn>

        <FadeOut>
       <div className='flex flex-col justify-center items-center'>
        <div>CSS</div>
        <div className='flex md:gap-2' >
          <span className='text-[2px] md:text-[8px] text-white/50'>Tailwind CSS ,</span>
          <span className='text-[2px] md:text-[8px] text-white/50' >Framer Motion ,</span>
          <span className='text-[2px] md:text-[8px] text-white/50' >GSAP</span>
        </div>
       </div>
        </FadeOut>
        
        <FadeIn>
       <p>JavaScript</p>
        </FadeIn>

        <FadeOut>
       <p>React</p>
         </FadeOut>

      </div>

      <div className='flex flex-row justify-evenly gap-[6.5vw] text-[1.5vw]'>
      <FadeIn>
       <p>Node.js</p>
      </FadeIn>

        <FadeOut>
       <p>Express.js</p>
         </FadeOut> 

         <FadeIn>
       <p>MongoDB</p>
         </FadeIn> 

          <FadeOut>
       <p>Git & GitHub</p>
         </FadeOut>
       
      </div>
    </div>
  )
}

export default Language
