import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experienceData = [
  {
    role: "Full Stack Web Development Intern",
    company: "StreamlineTech Pvt. Ltd.",
    date: "Jan 2026 - Feb 2026",
    description: [
      "Developed 3+ responsive web interfaces using React.js, HTML5, CSS3, and JavaScript ensuring consistent UX across mobile and desktop viewports.",
      "Integrated 5+ REST APIs for dynamic frontend-backend communication, enabling real-time data rendering without page reload.",
      "Built Node.js and MongoDB modules for dynamic application features; resolved 10+ cross-browser UI bugs using Chrome DevTools.",
      "Collaborated in a Git-based PR review workflow within a 4-person dev team following Agile development practices."
    ],
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 w-full max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Work <span className="text-secondary">Experience</span>
        </h2>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0 space-y-12">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-secondary shadow-[0_0_10px_rgba(139,92,246,0.8)] z-10"></div>
              <div className="md:hidden absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-secondary shadow-[0_0_10px_rgba(139,92,246,0.8)] z-10"></div>
              
              <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 md:ml-8 hover:border-secondary/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                      <FiBriefcase className="text-secondary" /> {exp.role}
                    </h3>
                    <h4 className="text-lg text-gray-400 font-medium">{exp.company}</h4>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-secondary font-semibold bg-secondary/10 px-4 py-1.5 rounded-full w-fit">
                    <FiCalendar /> {exp.date}
                  </div>
                </div>
                <ul className="list-disc list-inside text-muted leading-relaxed space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
