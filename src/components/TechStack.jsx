import { motion } from "framer-motion";
import { SiReact, SiNextdotjs, SiTailwindcss, SiFramer, SiTypescript, SiNodedotjs, SiMongodb, SiDocker } from "react-icons/si";

const techStack = [
  { icon: SiReact, color: "#61DAFB", name: "React" },
  { icon: SiTypescript, color: "#3178C6", name: "TypeScript" },
  { icon: SiTailwindcss, color: "#06B6D4", name: "Tailwind" },
  { icon: SiFramer, color: "#0055FF", name: "Framer" },
  { icon: SiNodedotjs, color: "#339933", name: "Node.js" },
  { icon: SiMongodb, color: "#47A248", name: "MongoDB" },
  { icon: SiNextdotjs, color: "#ffffff", name: "Next.js" },
  { icon: SiDocker, color: "#2496ED", name: "Docker" },
];

export default function TechStack() {
  return (
    <section className="py-12 w-full overflow-hidden border-y border-white/5 bg-black/20">
      <div className="flex w-full">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex gap-16 md:gap-32 whitespace-nowrap px-8 md:px-16"
        >
          {/* Double array for seamless loop */}
          {[...techStack, ...techStack].map((tech, i) => (
            <div key={i} className="flex items-center gap-4 text-muted hover:text-white transition-colors">
              <tech.icon size={48} style={{ color: tech.color !== "#ffffff" ? tech.color : "currentColor" }} />
              <span className="text-2xl font-bold tracking-wider">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
