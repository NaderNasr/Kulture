import { motion, AnimatePresence } from "framer-motion";

export default function ArtworkModal({ art, onClose }) {
  if (!art) return null;

  const imageUrl = art.image_id
    ? `https://www.artic.edu/iiif/2/${art.image_id}/full/1200,/0/default.jpg`
    : null;

  return (
    <AnimatePresence>
      {art && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            layoutId={`art-${art.id}`}
            className="relative max-w-4xl w-full mx-4 rounded-3xl overflow-hidden shadow-2xl"
          >
            {imageUrl && (
              <img
                src={imageUrl}
                alt={art.title}
                className="w-full h-auto object-contain"
              />
            )}

            <motion.div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-xl md:text-2xl font-medium">
                {art.title}
              </h2>
              <p className="text-neutral-300 text-sm mt-1">
                {art.artist_title || "Unknown artist"} —{" "}
                {art.date_display || "Unknown date"}
              </p>
            </motion.div>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white text-2xl font-light"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
