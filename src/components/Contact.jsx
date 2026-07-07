import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [status, setStatus] = useState("idle");

  const onSubmit = async (data) => {
    setStatus("loading");
    try {
      // These are placeholders. You'll need to set up your own EmailJS service, template, and public key.
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: data.name,
          reply_to: data.email,
          subject: data.subject,
          message: data.message,
        },
        import.meta.env.VITE_API_KEY || "YOUR_PUBLIC_KEY"
      );
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 w-full max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Get in <span className="text-accent">Touch</span>
        </h2>

        <div className="glass p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden">
          {/* Success Popup */}
          <AnimatePresence>
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="absolute inset-0 z-20 bg-background/90 backdrop-blur-md flex flex-col items-center justify-center rounded-3xl border border-green-500/30"
              >
                <FiCheckCircle size={64} className="text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-muted">I'll get back to you as soon as possible.</p>
              </motion.div>
            )}
            
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="absolute inset-0 z-20 bg-background/90 backdrop-blur-md flex flex-col items-center justify-center rounded-3xl border border-red-500/30"
              >
                <FiAlertCircle size={64} className="text-red-500 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Oops!</h3>
                <p className="text-muted">Something went wrong. Please try again later.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  {...register("name", { required: "Name is required" })}
                  className={`w-full bg-black/20 border ${errors.name ? "border-red-500" : "border-white/10"} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  {...register("email", { 
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                  })}
                  className={`w-full bg-black/20 border ${errors.email ? "border-red-500" : "border-white/10"} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
              <input
                {...register("subject", { required: "Subject is required" })}
                className={`w-full bg-black/20 border ${errors.subject ? "border-red-500" : "border-white/10"} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors`}
                placeholder="Project Inquiry"
              />
              {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea
                {...register("message", { required: "Message is required" })}
                rows={5}
                className={`w-full bg-black/20 border ${errors.message ? "border-red-500" : "border-white/10"} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none`}
                placeholder="Hello Jayesh, I would like to discuss..."
              ></textarea>
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-accent hover:bg-accent/80 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {status === "loading" ? "Sending..." : (
                <>
                  Send Message <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
