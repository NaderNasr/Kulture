import { useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Gallery from "./components/Gallery";


gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // floating text animation
    gsap.fromTo(
      ".title",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, ease: "power3.out" }
    );

    // background parallax scroll
    gsap.to(".hero-bg", {
      scale: 1.2,
      yPercent: 10,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-bg text-white overflow-x-hidden">
      {/* HERO */}
      <section className="hero relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?q=80&w=1920"
          alt="Background"
          className="hero-bg absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-bg" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10"
        >
          <h1 className="title text-5xl md:text-7xl font-light tracking-tight">
            The Motion Gallery
          </h1>
          <p className="mt-5 text-neutral-300 text-lg md:text-xl">
            Where art meets code.
          </p>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.25em] text-neutral-400 animate-bounce">
          SCROLL
        </div>
      </section>
<Gallery />

      {/* PLACEHOLDER FOR NEXT SECTION */}
      <section className="h-[150vh] bg-bg flex items-center justify-center">
        <h2 className="text-3xl text-neutral-400 font-light">
          ↓ Gallery coming next ↓
        </h2>
      </section>
    </div>
  );
}
