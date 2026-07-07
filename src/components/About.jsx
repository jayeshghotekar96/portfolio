import { motion } from "framer-motion";

const stats = [
  { label: "Projects Built", value: "3+" },
  { label: "Hackathons", value: "Finalist" },
  { label: "CGPA", value: "8.9" },
  { label: "Tech Events", value: "5+" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 w-full max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center md:text-left">
          About <span className="text-accent">Me</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 text-muted text-lg leading-relaxed space-y-6">
            <p>
              I am a final year <span className="text-white font-medium">Computer Engineering</span> student at LOGMIEER, Nashik with hands-on experience building Full Stack web applications. I am passionate about solving complex problems and shipping production-grade platforms.
            </p>
            <p>
              My technical expertise revolves around the MERN stack, working with <span className="text-white font-medium">React.js, Node.js, Express.js, MongoDB</span>, and designing scalable <span className="text-white font-medium">REST APIs</span>. I focus on creating highly performant, accessible, and responsive user interfaces with tools like Tailwind CSS and Framer Motion.
            </p>
            <p>
              As the <span className="text-white font-medium">Student Body President</span>, I actively organize hackathons and technical events, believing strongly in community building and collaborative learning. I am currently seeking full-time SDE roles for the 2027 placement batch to build impactful software.
            </p>
          </div>

          <div className="w-full lg:w-1/3 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:-translate-y-1 transition-transform border border-white/5 hover:border-white/20"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-sm text-muted font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
