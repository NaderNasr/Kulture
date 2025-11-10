import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ArtworkModal from "./ArtworkModal";

const API_URL =
  "https://api.artic.edu/api/v1/artworks?limit=18&fields=id,title,image_id,artist_title,date_display";

export default function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArt, setSelectedArt] = useState(null);

  useEffect(() => {
    async function fetchArt() {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setArtworks(data.data);
      } catch (err) {
        console.error("Error fetching art:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchArt();
  }, []);

  return (
    <section className="relative py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-light mb-10 text-center">
        Featured Artworks
      </h2>

      {loading ? (
        <p className="text-neutral-500 text-center">Loading gallery...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {artworks.map((art, i) => {
            const imageUrl = art.image_id
              ? `https://www.artic.edu/iiif/2/${art.image_id}/full/600,/0/default.jpg`
              : null;

            return (
              <motion.div
                key={art.id}
                layoutId={`art-${art.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm cursor-pointer"
                onClick={() => setSelectedArt(art)}
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={art.title}
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-64 flex items-center justify-center text-neutral-600 text-xs">
                    No image
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
                    {art.date_display || "Unknown date"}
                  </p>
                  <h3 className="text-sm font-medium line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-[10px] text-neutral-300">
                    {art.artist_title || "Unknown artist"}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <ArtworkModal art={selectedArt} onClose={() => setSelectedArt(null)} />
    </section>
  );
}
