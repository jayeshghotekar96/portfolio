import { motion } from "framer-motion";
import { SiLeetcode, SiGeeksforgeeks, SiCodechef, SiHackerrank, SiCodeforces } from "react-icons/si";

const profiles = [
  { name: "LeetCode", icon: SiLeetcode, color: "#FFA116", link: "https://leetcode.com/u/jayeshghotekar96/", stats: "400+ Solved" },
  { name: "GeeksforGeeks", icon: SiGeeksforgeeks, color: "#2F8D46", link: "https://www.geeksforgeeks.org/user/jayeshghotekar96/", stats: "Institute Rank 1" },
  { name: "CodeChef", icon: SiCodechef, color: "#5B4638", link: "https://www.codechef.com/users/jayeshghotekar96", stats: "3 Star (Max 1650)" },
  { name: "HackerRank", icon: SiHackerrank, color: "#00EA64", link: "https://www.hackerrank.com/jayeshghotekar96", stats: "5 Star Problem Solving" },
  { name: "Codeforces", icon: SiCodeforces, color: "#1F8ACB", link: "https://codeforces.com/profile/jayeshghotekar96", stats: "Pupil (1250)" },
];

export default function CodingProfiles() {
  return (
    <section className="py-24 px-6 w-full max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Coding <span className="text-secondary">Profiles</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {profiles.map((profile, idx) => (
            <motion.a
              key={idx}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all border border-white/5"
              style={{ '--hover-color': profile.color }}
            >
              <profile.icon size={48} className="mb-4 transition-colors duration-300" style={{ color: profile.color }} />
              <h3 className="font-bold text-white mb-1">{profile.name}</h3>
              <p className="text-xs text-muted font-medium">{profile.stats}</p>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
