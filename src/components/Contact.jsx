import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-neutral-50 text-neutral-800"
    >
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(146).jpg"
          alt="Studio background"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.6]"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-light tracking-tight text-white">
            Let’s Connect
          </h1>
          <p className="mt-6 text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you’re a collector, an artist, or a collaborator — Kulture
            is always open for conversation.
          </p>
        </div>
      </div>

      {/* Contact Info + Form */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16">
        {/* Left Side – Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-medium mb-6">Get in Touch</h2>
          <p className="text-neutral-600 mb-8 leading-relaxed">
            Have a question about a collection, a partnership inquiry, or
            something else? We’d love to hear from you.
          </p>

          <ul className="space-y-6 text-neutral-700">
            <li className="flex items-center space-x-4">
              <Mail className="w-5 h-5 text-neutral-500" />
              <span>hello@kulture.art</span>
            </li>
            <li className="flex items-center space-x-4">
              <Phone className="w-5 h-5 text-neutral-500" />
              <span>+962 7 9999 8888</span>
            </li>
            <li className="flex items-center space-x-4">
              <MapPin className="w-5 h-5 text-neutral-500" />
              <span>Amman, Jordan</span>
            </li>
          </ul>

          <div className="mt-12">
            <img
              src="https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(51).jpg"
              alt="Kulture studio interior"
              className="rounded-2xl shadow-lg object-cover h-[200px] w-full"
            />
          </div>
        </motion.div>

        {/* Right Side – Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-md p-8 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for reaching out! We'll get back to you shortly.");
          }}
        >
          <h3 className="text-xl font-medium">Send us a message</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-neutral-600">Full Name</label>
              <input
                type="text"
                required
                className="w-full border border-neutral-200 rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-black/70"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm text-neutral-600">Email</label>
              <input
                type="email"
                required
                className="w-full border border-neutral-200 rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-black/70"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="text-sm text-neutral-600">Message</label>
              <textarea
                required
                rows="5"
                className="w-full border border-neutral-200 rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-black/70 resize-none"
                placeholder="Tell us more about your inquiry..."
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-full font-medium hover:bg-neutral-800 transition"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Map / Visual Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative h-[50vh] overflow-hidden"
      >
        <img
          src="https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(51).jpg"
          alt="Kulture city skyline"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center text-white px-6">
          <h2 className="text-2xl md:text-3xl font-light mb-3">
            Visit Our Studio
          </h2>
          <p className="text-white/80 max-w-md">
            We welcome private viewings, curator meetings, and collaborations by
            appointment only.
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
}
