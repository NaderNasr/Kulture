import { motion } from "framer-motion";
import Hero from "../components/Hero";
import FeaturedPaintings from "../components/FeaturedPaintings";
import FeaturedArtists from "../components/FeaturedArtists";

const pageVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  return (
    <motion.main
      variants={pageVariants}
      initial="hidden"
      animate="show"
      className="pt-24" // offset for fixed navbar
    >
      <motion.div variants={sectionVariants}>
        <Hero />
      </motion.div>

      <motion.div variants={sectionVariants}>
        <FeaturedPaintings />
      </motion.div>

      <motion.div variants={sectionVariants}>
        <FeaturedArtists />
      </motion.div>
    </motion.main>
  );
}
