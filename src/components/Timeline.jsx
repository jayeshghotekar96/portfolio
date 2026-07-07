import { motion } from "framer-motion";
import { FiBriefcase, FiBookOpen, FiAward, FiStar } from "react-icons/fi";

const timelineEvents = [
  {
    type: "school",
    title: "Higher Secondary (12th)",
    subtitle: "N.E.S. & Jr. College Rui",
    date: "2023",
    icon: FiBookOpen,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    type: "engineering",
    title: "B.E. Computer Engineering",
    subtitle: "LOGMIEER, Nashik",
    date: "Jul 2023",
    icon: FiBookOpen,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    type: "achievement",
    title: "PVGHackHub Finalist",
    subtitle: "National Level Hackathon",
    date: "2025",
    icon: FiAward,
    color: "text-green-400",
    bgColor: "bg-green-400/10",
  },
  {
    type: "internship",
    title: "Full Stack Intern",
    subtitle: "StreamlineTech Pvt. Ltd.",
    date: "Jan 2026",
    icon: FiBriefcase,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
  {
    type: "project",
    title: "MHT-CET CAP Predictor",
    subtitle: "EdTech Platform",
    date: "Shipped",
    icon: FiStar,
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
  },
];

export default function Timeline() {
  return (
    <section className="py-24 px-6 w-full max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-20 text-center">
          My <span className="text-accent">Journey</span>
        </h2>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-white/10 rounded-full hidden md:block"></div>

          <div className="space-y-12">
            {timelineEvents.map((event, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center justify-between w-full ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                {/* Empty Space for alternate side */}
                <div className="hidden md:block w-[45%]"></div>
                
                {/* Center Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 + 0.2 }}
                  className="relative z-10 w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center shadow-lg my-4 md:my-0"
                >
                  <event.icon size={20} className={event.color} />
                </motion.div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="w-full md:w-[45%] glass p-6 rounded-3xl border border-white/5 hover:border-accent/30 transition-all hover:-translate-y-1 text-center md:text-left"
                >
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${event.bgColor} ${event.color}`}>
                    {event.date}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
                  <p className="text-muted font-medium">{event.subtitle}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
