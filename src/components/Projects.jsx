import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "MHT-CET CAP Admission Predictor",
    description: "A serverless EdTech platform predicting CAP cutoffs using a recency-weighted predictor across 95+ reservation categories with 10,000+ historical records. Achieved 0ms interaction latency with browser localStorage.",
    image: "/cap-predictor.webp",
    tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind"],
    github: "https://github.com/jayeshghotekar96",
    live: "#",
    featured: true,
  },
  {
    title: "Encrypted Network Traffic Threat Detection",
    description: "Built a cybersecurity prototype detecting threats in encrypted traffic via packet metadata analysis (timing, flow size) without decrypting payload. Applied statistical anomaly detection on simulated datasets.",
    image: "https://via.placeholder.com/800x500",
    tags: ["Python", "Anomaly Detection", "Metadata Analysis"],
    github: "https://github.com/jayeshghotekar96",
    live: "#",
    featured: true,
  },
  {
    title: "Music Mania - Spotify Clone",
    description: "A fully functional Spotify-inspired music player built entirely with vanilla JavaScript without any libraries. Features custom DOM-based player controls and a mobile-first responsive layout.",
    image: "https://via.placeholder.com/800x500",
    tags: ["HTML5", "CSS3", "Vanilla JavaScript"],
    github: "https://github.com/jayeshghotekar96",
    live: "#",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 w-full max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Featured <span className="text-accent">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group glass rounded-3xl overflow-hidden border border-white/5 hover:border-accent/40 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-accent/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent opacity-80"></div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-muted text-sm mb-6 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium bg-white/5 text-gray-300 px-3 py-1 rounded-full border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
                  >
                    <FiGithub size={16} /> Code
                  </a>
                  <a
                    href={project.live}
                    className="flex items-center gap-2 text-sm font-medium text-background bg-accent hover:bg-accent/80 px-4 py-2 rounded-lg transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                  >
                    <FiExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
