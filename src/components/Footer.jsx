import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 1.0, triggerOnce: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  const variants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", damping: 20, stiffness: 120 },
    },
  };

  return (
    <motion.footer
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={controls}
      className="relative z-10 bg-neutral-950 text-neutral-200 mt-32 px-6 md:px-12 py-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        {/* 🖼 Brand Section */}
        <div>
          <h2 className="text-2xl font-light text-white mb-4 tracking-tight">
            KULTURE.
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
            A curated selection of paintings, sculptures, and digital art from
            emerging and established creators around the world.
          </p>
        </div>

        {/* 🧭 Navigation */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-300 mb-4">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/gallery"
                className="hover:text-white transition-colors duration-200"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-white transition-colors duration-200"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-white transition-colors duration-200"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* ✉️ Newsletter */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-300 mb-4">
            Stay Inspired
          </h3>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2"
          >
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 rounded-lg bg-neutral-900 text-neutral-100 text-sm border border-neutral-700 focus:outline-none focus:border-white transition"
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-white text-black hover:bg-neutral-200 transition"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800 mt-16 pt-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} KULTURE Gallery — All rights reserved.
      </div>
      <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-t from-neutral-950/80 to-transparent pointer-events-none" />

    </motion.footer>
  );
}
