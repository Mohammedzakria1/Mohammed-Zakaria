import React from 'react'
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { TbBrandFiverr } from "react-icons/tb";
import { FaWhatsapp } from "react-icons/fa";
import { motion  } from 'framer-motion';

const Footer = () => {

  const clasName='w-8 h-8 hover:scale-90 transition-all duratin-300 text-white/90'

  return (
    <motion.div className=' bg-[#020617] py-10 f
    flex flex-col justify-between items-center' >
      <p className='text-gray-300 font-bold' >Mohammed Zakaria</p>
      <p className='text-gray-400 font-serif font-semibold' >Designed & developed by Mohammed Zakaria</p>
      <p className='text-gray-400 font-sans font-semibold' > MERN Stack Developer</p>
      <div className='flex gap-5 mt-2'>
        <FaLinkedinIn className={clasName} />
        <FaGithub className={clasName} />
        <TbBrandFiverr className={clasName} />
        <FaWhatsapp className={clasName} />
      </div>
    </motion.div>
  )
}

export default Footer
