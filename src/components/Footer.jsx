import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-card/40 border-t border-white/5 py-12 px-6 mt-20 relative z-10 backdrop-blur-md">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start">
          <a href="#" className="text-2xl font-bold tracking-tighter text-white mb-2">
            JG<span className="text-accent">.</span>
          </a>
          <p className="text-muted text-sm text-center md:text-left max-w-xs">
            Building world-class digital experiences with precision and passion.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="https://github.com/jayeshghotekar96" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
            <FiGithub size={18} />
          </a>
          <a href="https://linkedin.com/in/jayeshghotekar96" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
            <FiLinkedin size={18} />
          </a>
          <a href="mailto:jayeshghotekar96@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
            <FiMail size={18} />
          </a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm font-medium text-muted hover:text-white transition-colors"
          >
            Back to Top <FiArrowUp />
          </button>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Jayesh Ghotekar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
