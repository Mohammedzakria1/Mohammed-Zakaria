import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    desc: "Full-stack MERN application with authentication, payment integration, and admin dashboard.",
    image: "https://via.placeholder.com/500",
  },
  {
    id: 2,
    title: "Portfolio Website",
    desc: "Modern animated portfolio built with React, Tailwind, and Framer Motion.",
    image: "https://via.placeholder.com/500",
  },
  {
    id: 3,
    title: "Task Manager App",
    desc: "CRUD app with real-time updates and MongoDB backend.",
    image: "https://via.placeholder.com/500",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Projects() {
  return (
    <section className="bg-[#020617] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto relative">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-30">
          My <span className="text-cyan-400">Projects</span>
        </h2>

        {/* Center Line */}
        <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-1 h-full mt-30 bg-white/10"></div>

        {projects.map((project, index) => {
          const isLeft = index % 2 === 0;

          return (
            <motion.div
              key={project.id}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative mb-20"
            >
              {/* Dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-cyan-400 rounded-full border-4 border-[#020617] z-10"></div>

              <div className={`flex flex-col md:flex-row items-center ${isLeft ? "" : "md:flex-row-reverse"}`}>
                
                {/* Image */}
                <div className="md:w-1/2 p-4">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="rounded-xl shadow-lg hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Content */}
                <div className="md:w-1/2 p-4">
                  <div className="bg-[#0f172a] p-6 rounded-xl border border-white/10 shadow-lg">
                    <h3 className="text-xl font-semibold mb-3 text-cyan-400">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {project.desc}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}