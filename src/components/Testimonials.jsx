import { motion } from "framer-motion";
import { FiMessageSquare } from "react-icons/fi";

const testimonials = [
  {
    name: "John Doe",
    role: "Senior Engineer at Google",
    text: "Jayesh is an exceptional developer. His ability to craft beautiful UIs while maintaining solid architecture is rare to find. Highly recommended!",
    avatar: "https://via.placeholder.com/100",
  },
  {
    name: "Jane Smith",
    role: "Product Manager at Tech Corp",
    text: "Working with Jayesh was a breeze. He delivered the project ahead of schedule and the code quality was top-notch.",
    avatar: "https://via.placeholder.com/100",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 w-full max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Client <span className="text-accent">Testimonials</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 relative group"
            >
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                <FiMessageSquare size={20} />
              </div>
              <p className="text-muted italic mb-6 relative z-10">"{testimonial.text}"</p>
              <div className="flex items-center gap-4 relative z-10">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border border-white/10" />
                <div>
                  <h4 className="font-bold text-white group-hover:text-accent transition-colors">{testimonial.name}</h4>
                  <p className="text-xs text-muted font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
