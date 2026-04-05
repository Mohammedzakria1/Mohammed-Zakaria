import {  FaServer } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import { TbDeviceMobileCode } from "react-icons/tb";
import { SiHeroui } from "react-icons/si";
import { FadeIn , FadeOut ,FadeUp } from "./Animation";

export default function AboutSection() {
  return (
    <section className="bg-[#0f172a]  text-white py-46 px-5 md:px-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 justify-center items-center">

        {/* LEFT TIMELINE */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-orange-800"></div>

          <div className="space-y-10 pl-12 flex flex-col gap-10 text-center">
          
            {/* Item 1 */}
            <FadeIn>
            <div className="relative flex items-center gap-4">
               <span className="absolute -left-10.5 w-5 h-5 bg-white/80 rounded-full"></span>
              <FaLaptopCode className="text-white text-2xl" />
              <p className="text-lg font-medium">Website Development</p>
            </div>
            </FadeIn>

            <FadeOut>
            {/* Item 2 */}
            <div className="relative flex items-center gap-4">
             <span className="absolute -left-10.5 w-5 h-5 bg-white/80 rounded-full"></span>
              <TbDeviceMobileCode className="text-white text-2xl" />
              <p className="text-lg font-medium">Web App Development</p>
            </div>
            </FadeOut>
             
             <FadeIn>
            {/* Item 3 */}
            <div className="relative flex items-center gap-4">
              <span className="absolute -left-10.5 w-5 h-5 bg-white/80 rounded-full"></span>
              <SiHeroui className="text-white text-2xl" />
              <p className="text-lg font-medium">UI/UX Design</p>
            </div>
            </FadeIn>

          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col gap-8 justify-center ">
          <FadeUp>
          <h2 className="text-4xl font-bold mb-6 text-center">About me</h2>
          </FadeUp>

          <FadeIn>
          <p className="text-gray-300 leading-relaxed mb-8 text-center">
         I embarked on my web development journey in 2024, gaining hands-on experience in building web applications from the ground up. Through this process, I developed a strong understanding of both front-end and back-end development, as well as the full lifecycle of creating functional, user-friendly web solutions. This experience has deepened my passion for web development, allowing me to combine creativity with problem-solving, continuously learn new technologies, and transform ideas into fully realized digital products. </p>
        </FadeIn>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 text-center">
            
            <div>
              <FadeOut>
              <h3 className="text-3xl font-bold">
                20 <span className="text-orange-500">+</span>
              </h3>
              <p className="text-gray-400 text-sm">Completed Projects</p>
              </FadeOut>
            </div>

            <div>
              <FadeUp>
              <h3 className="text-3xl font-bold">
                95 <span className="text-orange-500">%</span>
              </h3>
              <p className="text-gray-400 text-sm">Client Satisfaction</p>
              </FadeUp>
            </div>

            <div>
              <FadeIn>
              <h3 className="text-3xl font-bold">
                2 <span className="text-orange-500">+</span>
              </h3>
              <p className="text-gray-400 text-sm">Years of Experience</p>
              </FadeIn>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}