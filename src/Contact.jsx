import { motion } from "framer-motion";
import { useState } from "react";

const inputStyle =
  "w-full bg-transparent border-b border-gray-500 focus:border-cyan-400 outline-none py-2 text-sm placeholder-transparent";

const labelStyle =
  "absolute left-0 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-focus:-top-4 peer-focus:text-cyan-400 peer-focus:text-xs";

function InputField({ label, name, type = "text" }) {
  return (
    <div className="relative mb-8">
      <input
        type={type}
        name={name}
        placeholder=" "
        className={`${inputStyle} peer`}
      />
      <label className={labelStyle}>{label}</label>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="bg-[#0f172a] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-sm tracking-widest text-gray-400 mb-4 relative inline-block">
            <span className="before:absolute before:-left-10 before:top-1/2 before:w-8 before:h-[2px] before:bg-gray-400"></span>
            CONTACT
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Want to have a{" "}
            <span className="text-yellow-400">project</span>
          </h2>

          <h3 className="text-2xl text-green-400 mb-8">
            Let's talk
          </h3>

          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md transition shadow-lg hover:shadow-blue-500/30">
            Contact
          </button>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.form
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <InputField label="Name here" name="name" />
          <InputField label="Email Address" name="email" type="email" />

          <div className="relative mb-8">
            <textarea
              placeholder=" "
              rows="3"
              className={`${inputStyle} peer resize-none`}
            ></textarea>
            <label className={labelStyle}>Message</label>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md transition shadow-md hover:shadow-blue-500/30"
          >
            Submit
          </button>
        </motion.form>

      </div>
    </section>
  );
}