import { useState } from "react";
import HeroSection from "./HeroSection";

export default function PortfolioNavbar() {
  const [open, setOpen] = useState(false);

  return (
<nav className="bg-[#0f172a]/80  text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold">
          Mohammed Zakaria<span className="text-yellow-400">.</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-medium">

          <li className="group cursor-pointer">
            <span>
              Home
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </span>
          </li>

          <li className="group cursor-pointer">
            <span>
              About
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </span>
          </li>

          <li className="group cursor-pointer">
            <span>
              Projects
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </span>
          </li>

          <li className="group cursor-pointer">
            <span>
              Skills
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </span>
          </li>

          <li className="group cursor-pointer">
            <span>
              Contact
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </span>
          </li>

          {/* Hire Button */}
          <button className="ml-4 px-5 py-2 bg-yellow-400 text-black rounded-full font-semibold hover:bg-yellow-300 transition">
            Hire Me
          </button>

        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className={`w-6 h-0.5 bg-white transition ${open ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`w-6 h-0.5 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-white transition ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur p-6 transition-all duration-300 ">
          <ul className="flex flex-col gap-6 justify-center items-center text-lg">

            <li className="group cursor-pointer ">
              Home
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="group cursor-pointer">
              About
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="group cursor-pointer">
              Projects
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="group cursor-pointer">
              Skills
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="group cursor-pointer">
              Contact
              <span className="block h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            {/* Hire Button */}
            <button className="mt-4 px-5 py-2 bg-yellow-400 text-black rounded-full font-semibold hover:bg-yellow-300 transition">
              Hire Me
            </button>
          </ul>
          
        </div>
      )}
      <div>
      <HeroSection/>
      </div>
    </nav>
  );
}