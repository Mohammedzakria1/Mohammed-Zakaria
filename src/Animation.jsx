import { motion } from "framer-motion";


export  function FadeIn({ children, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: "easeOut" }}
      viewport={{ once: true, amount: 1 }}
    >
      {children}
    </motion.div>
  );
}

export  function FadeOut({ children, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 1 }}
    >
      {children}
    </motion.div>
  );
}

export function FadeUp({children , className}){
  return(
    <motion.div
    className={className}
    initial={{opacity:0 , y:80}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:2, ease:'easeIn'}}
    viewport={{once:true , amount:1}}
    >
     {children}
    </motion.div>
  )
}

