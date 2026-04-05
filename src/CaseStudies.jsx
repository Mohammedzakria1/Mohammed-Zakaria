import { motion } from "framer-motion";

const caseStudies = [
  {
    id: 1,
    title: "E-Commerce Platform",
    problem:
      "Client needed a scalable online store with secure payments and fast performance.",
    solution:
      "Built a full MERN stack app with JWT authentication, Stripe payments, and optimized APIs.",
    result:
      "Improved load speed by 40% and increased user engagement significantly.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "https://via.placeholder.com/600x400",
    live: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Task Management System",
    problem:
      "Users struggled to manage tasks efficiently with real-time updates.",
    solution:
      "Developed a real-time MERN app with WebSocket integration.",
    result:
      "Boosted productivity and user retention.",
    tech: ["React", "Express", "MongoDB", "Socket.io"],
    image: "https://via.placeholder.com/600x400",
    live: "#",
    github: "#",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.2 },
  },
};

const card = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

export default function CaseStudies() {
  return (
    <section className="bg-[#020617] text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Case <span className="text-cyan-400">Studies</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Real-world projects with measurable impact and scalable solutions.
          </p>
        </motion.div>

        {/* Case Study Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-16"
        >
          {caseStudies.map((item, index) => {
            const reverse = index % 2 !== 0;

            return (
              <motion.div
                key={item.id}
                variants={card}
                className={`grid md:grid-cols-2 gap-10 items-center ${
                  reverse ? "md:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={`${reverse ? "md:col-start-2" : ""}`}>
                  <div className="overflow-hidden rounded-2xl group">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-5">
                  <h3 className="text-2xl font-semibold text-cyan-400">
                    {item.title}
                  </h3>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Problem</p>
                    <p className="text-gray-300 text-sm">{item.problem}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Solution</p>
                    <p className="text-gray-300 text-sm">{item.solution}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Result</p>
                    <p className="text-gray-300 text-sm">{item.result}</p>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4">
                    <a
                      href={item.live}
                      className="px-5 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-md text-sm transition"
                    >
                      Live Demo
                    </a>
                    <a
                      href={item.github}
                      className="px-5 py-2 border border-gray-500 hover:border-cyan-400 rounded-md text-sm transition"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}