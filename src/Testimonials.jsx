import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "Startup Founder",
    feedback:
      "Outstanding work! Delivered a high-quality MERN application with clean code and excellent performance.",
    image: "https://i.pravatar.cc/100?img=1",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Product Manager",
    feedback:
      "Very professional and responsive. The UI/UX exceeded expectations and everything was delivered on time.",
    image: "https://i.pravatar.cc/100?img=2",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Lee",
    role: "Business Owner",
    feedback:
      "Highly recommend! Great communication and strong technical skills in full-stack development.",
    image: "https://i.pravatar.cc/100?img=3",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Auto slide
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setIndex((prev) => (prev + 1) % testimonials.length);
  //   }, 4000);
  //   return () => clearInterval(interval);
  // }, []);

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="bg-[#020617] text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Client <span className="text-cyan-400">Testimonials</span>
          </h2>
          <p className="text-gray-400 mt-3">
            What my clients say about my work
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative">

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[index].id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.5 }}
              className="bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl"
            >
              {/* Image */}
              <img
                src={testimonials[index].image}
                alt=""
                className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-cyan-400"
              />

              {/* Feedback */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                “{testimonials[index].feedback}”
              </p>

              {/* Stars */}
              <div className="flex justify-center mb-3">
                {[...Array(testimonials[index].rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>

              {/* Name */}
              <h3 className="font-semibold text-lg">
                {testimonials[index].name}
              </h3>
              <p className="text-gray-400 text-sm">
                {testimonials[index].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Buttons */}
          <div className="flex justify-center gap-6 mt-8">
            <button
              onClick={prevSlide}
              className="px-4 py-2 border border-gray-500 rounded-md hover:border-cyan-400 transition"
            >
              Prev
            </button>
            <button
              onClick={nextSlide}
              className="px-4 py-2 border border-gray-500 rounded-md hover:border-cyan-400 transition"
            >
              Next
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}