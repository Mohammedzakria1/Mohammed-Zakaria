import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Frontend Development",
    desc: "Crafting modern, responsive, and high-performance interfaces using React and Tailwind.",
    icon: FaCode,
  },
  {
    id: 2,
    title: "Backend Development",
    desc: "Building scalable APIs and secure server-side applications with Node.js and Express.",
    icon: FaServer,
  },
  {
    id: 3,
    title: "Database Solutions",
    desc: "Designing optimized and secure MongoDB databases for real-world applications.",
    icon: FaDatabase,
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.2 },
  },
};

const card = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section className="relative py-20 px-6 bg-[#020617] text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-33 -left-33 w-120 h-120 bg-cyan-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute -bottom-33 -right-33 w-120 h-120 bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            My <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Delivering full-stack MERN solutions with performance, scalability, and modern design.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                variants={card}
                className="group relative p- rounded-2xl bg-linear-to-r from-cyan-500/30 via-purple-500/30 to-transparent hover:from-cyan-400 hover:via-purple-400 transition duration-500"
              >
                {/* Glass Card */}
                <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-6 h-full border border-white/10">
                  
                  {/* Icon */}
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-linear-to-br from-cyan-500/20 to-purple-500/20 text-cyan-400 text-2xl mb-5 
                  group-hover:scale-110 group-hover:rotate-6 transition duration-300">
                    <Icon />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  {/* Hover Line */}
                  <div className="mt-6 h-1 w-0 bg-linear-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-500"></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}