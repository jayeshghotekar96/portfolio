import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";

const educationData = [
  {
    degree: "Bachelor of Engineering (B.E.) — Computer Engineering",
    institution: "LOGMIEER, Savitribai Phule Pune University, Nashik",
    duration: "Jul 2023 - Aug 2027",
    grade: "CGPA: 8.9 / 10.0",
    details: "Currently pursuing degree with a focus on core computer science subjects, software development, and modern technologies.",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "N.E.S. & Jr. College Rui",
    duration: "2021 - 2023",
    grade: "75%",
    details: "Studied Physics, Chemistry, and Mathematics. Developed a strong foundation in analytical and problem-solving skills.",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 w-full max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          My <span className="text-accent">Education</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500 text-accent">
                <FiBookOpen size={100} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{edu.degree}</h3>
              <h4 className="text-lg text-accent font-medium mb-4 relative z-10">{edu.institution}</h4>
              <div className="flex gap-4 mb-4 relative z-10">
                <span className="text-xs font-semibold bg-white/10 text-white px-3 py-1 rounded-full">{edu.duration}</span>
                <span className="text-xs font-semibold bg-accent/20 text-accent px-3 py-1 rounded-full border border-accent/20">{edu.grade}</span>
              </div>
              <p className="text-muted text-sm relative z-10 leading-relaxed">
                {edu.details}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
