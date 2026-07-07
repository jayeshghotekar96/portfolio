import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

const certifications = [
  {
    name: "AWS Certified Developer - Associate",
    issuer: "Amazon Web Services",
    date: "2023",
    link: "#",
  },
  {
    name: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera",
    date: "2023",
    link: "#",
  },
  {
    name: "MongoDB Node.js Developer Path",
    issuer: "MongoDB University",
    date: "2022",
    link: "#",
  },
];

export default function Certifications() {
  return (
    <section className="py-24 px-6 w-full max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Licenses & <span className="text-accent">Certifications</span>
        </h2>

        <div className="flex flex-col gap-4">
          {certifications.map((cert, idx) => (
            <motion.a
              key={idx}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-accent/30 hover:bg-white/5 transition-all flex flex-col md:flex-row md:items-center justify-between group"
            >
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <FiCheckCircle size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">{cert.name}</h3>
                  <p className="text-muted text-sm">{cert.issuer}</p>
                </div>
              </div>
              <div className="text-sm font-medium bg-white/10 px-4 py-2 rounded-full w-fit">
                {cert.date}
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
