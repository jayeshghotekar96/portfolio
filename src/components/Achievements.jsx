import { motion } from "framer-motion";
import { FiAward, FiStar } from "react-icons/fi";

const achievements = [
  {
    title: "Student Body President - LOGMIEER",
    description: "Organised 5+ hackathons and technical events for 200+ students; managed cross-team coordination across academic departments.",
    date: "2023 - 2026",
  },
  {
    title: "Finalist - PVGHackHub National Hackathon",
    description: "Built and presented AI-driven network traffic threat detection prototype in a competitive 24-hour national format.",
    date: "2025",
  },
];

export default function Achievements() {
  return (
    <section className="py-24 px-6 w-full max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          <span className="text-yellow-400">Achievements</span> & Awards
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-yellow-400/30 transition-all flex flex-col h-full group"
            >
              <div className="w-12 h-12 bg-yellow-400/10 text-yellow-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FiAward size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-muted text-sm mb-6 flex-1">{item.description}</p>
              <div className="flex items-center gap-2 text-xs font-bold text-yellow-400/80 uppercase tracking-widest mt-auto">
                <FiStar size={12} /> {item.date}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
