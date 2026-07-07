import { motion } from "framer-motion";

export default function GithubStats() {
  const username = "jayeshghotekar96";
  
  return (
    <section className="py-24 px-6 w-full max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          GitHub <span className="text-accent">Stats</span>
        </h2>

        <div className="flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-3/4 lg:w-2/3 glass p-4 md:p-8 rounded-3xl border border-white/5"
          >
            <img
              src={`https://ghchart.rshah.org/3B82F6/${username}`}
              alt="GitHub Contributions Graph"
              className="w-full"
            />
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8 w-full md:w-3/4 lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex-1 glass p-4 rounded-3xl border border-white/5"
            >
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&title_color=3B82F6&text_color=ffffff&icon_color=3B82F6`}
                alt="GitHub Stats"
                className="w-full"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex-1 glass p-4 rounded-3xl border border-white/5"
            >
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&title_color=3B82F6&text_color=ffffff`}
                alt="Top Languages"
                className="w-full"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
