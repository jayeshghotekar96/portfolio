import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload } from "react-icons/fi";
import { SiLeetcode, SiCodechef, SiGeeksforgeeks, SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTypescript, SiTailwindcss, SiDocker, SiGit } from "react-icons/si";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 relative w-full overflow-hidden">
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left z-10">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm shadow-xl"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse"></span>
            <span className="text-sm font-medium text-gray-300 tracking-wide">Available for Internship</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
          >
            Jayesh Ghotekar
          </motion.h1>
          
          {/* Animated Typing Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-12 mb-6 text-2xl md:text-3xl text-accent font-semibold"
          >
            <TypeAnimation
              sequence={[
                'Full Stack Developer', 2000,
                'MERN Stack Developer', 2000,
                'React Developer', 2000,
                'Backend Developer', 2000,
                'Problem Solver', 2000,
                'Open Source Enthusiast', 2000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          {/* Professional Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-muted text-lg max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0"
          >
            Building scalable full-stack web applications with <span className="text-white">React, Node.js, Express, and MongoDB</span>. Passionate about creating fast, responsive, and user-friendly digital experiences.
          </motion.p>
          
          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start mb-12"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-accent to-secondary text-white font-semibold rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Contact Me <FiMail />
              </span>
            </a>
            <a
              href="https://drive.google.com/file/d/1mV8TbeWM590oq1yceS4kkTKDPXaEC1Eb/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all hover:scale-105 backdrop-blur-sm"
            >
              Resume <FiDownload />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-gray-400 hover:text-white font-medium rounded-full transition-all hover:-translate-y-1"
            >
              View Projects
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-6 justify-center lg:justify-start text-muted"
          >
            <a href="https://github.com/jayeshghotekar96" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:-translate-y-1 transform duration-200"><FiGithub size={24} /></a>
            <a href="https://linkedin.com/in/jayeshghotekar96" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:-translate-y-1 transform duration-200"><FiLinkedin size={24} /></a>
            <a href="https://leetcode.com/u/jayeshghotekar96/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:-translate-y-1 transform duration-200"><SiLeetcode size={24} /></a>
            <a href="https://www.codechef.com/users/jayeshghotekar96" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:-translate-y-1 transform duration-200"><SiCodechef size={24} /></a>
            <a href="https://www.geeksforgeeks.org/user/jayeshghotekar96/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:-translate-y-1 transform duration-200"><SiGeeksforgeeks size={24} /></a>
          </motion.div>
        </div>

        {/* Image & Floating Icons */}
        <div className="flex-1 relative z-10 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative w-72 h-72 md:w-96 md:h-96"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent to-secondary opacity-20 blur-2xl animate-pulse"></div>
            <img
              src="https://via.placeholder.com/400"
              alt="Jayesh Ghotekar"
              className="rounded-full w-full h-full object-cover border-2 border-white/10 shadow-2xl relative z-10"
            />

            {/* Floating Tech Icons */}
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-4 -left-4 glass p-3 rounded-2xl text-[#61DAFB]">
              <SiReact size={32} />
            </motion.div>
            <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute top-1/4 -right-8 glass p-3 rounded-2xl text-[#339933]">
              <SiNodedotjs size={32} />
            </motion.div>
            <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute -bottom-8 left-1/4 glass p-3 rounded-2xl text-[#3178C6]">
              <SiTypescript size={32} />
            </motion.div>
            <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} className="absolute bottom-1/4 -left-8 glass p-3 rounded-2xl text-[#47A248]">
              <SiMongodb size={32} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
