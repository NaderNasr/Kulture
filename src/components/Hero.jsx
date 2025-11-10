import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center text-center px-6 pt-48 pb-24 bg-white overflow-hidden"
    >
      {/* 🎨 Animated paint-splash gradient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ backgroundPosition: "0% 0%" }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage: `
            radial-gradient(at 20% 20%, rgba(255, 0, 38, 1) 0px, transparent 20%),
            radial-gradient(at 80% 10%, rgba(0, 157, 255, 0.91) 0px, transparent 60%),
            radial-gradient(at 0% 100%, rgba(255, 217, 0, 0.68) 0px, transparent 60%),
            radial-gradient(at 100% 80%, rgba(0, 255, 0, 1) 0px, transparent 60%)
          `,
          backgroundSize: "200% 200%",
          filter: "blur(60px)",
        }}
      />

      {/* 💡 subtle top vignette for studio feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-transparent pointer-events-none" />

      {/* 🖋️ Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-3xl mx-auto z-10"
      >
        <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-b from-black via-neutral-800 to-neutral-600">
          Discover Art that <span className="font-medium text-black">Moves You</span>
        </h1>

        <p className="text-neutral-600 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Explore an ever-evolving curation of artworks from the world’s leading artists and creators.
          Every piece tells a story — let’s find yours.
        </p>

        <motion.a
          href="#gallery"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block px-8 py-3 bg-black text-white text-sm uppercase tracking-widest rounded-full shadow-md hover:shadow-lg transition"
        >
          Explore the Gallery
        </motion.a>
      </motion.div>
    </section>
  );
}
