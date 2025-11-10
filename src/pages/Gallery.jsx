import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArt() {
      try {
        const res = await fetch(
          "https://api.artic.edu/api/v1/artworks?limit=18&fields=id,title,artist_title,image_id,category_titles,date_display"
        );
        const data = await res.json();
        setArtworks(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchArt();
  }, []);

  return (
    <section className="min-h-screen bg-neutral-50 px-6 md:px-12 py-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-900">
          Explore the Gallery
        </h1>
        <p className="text-neutral-600 mt-4 text-lg max-w-2xl mx-auto">
          Browse curated artworks by category — discover paintings, sculptures, and more.
        </p>
      </motion.div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center items-center py-20 text-neutral-500">
          Loading artworks...
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {artworks.map((art) => {
            const imageUrl = art.image_id
              ? `https://www.artic.edu/iiif/2/${art.image_id}/full/843,/0/default.jpg`
              : null;

            return (
              <motion.div
                key={art.id}
                layout
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all"
              >
                <Link to={`/painting/${art.id}`}>
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={art.title}
                      className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-72 bg-neutral-200 flex items-center justify-center text-neutral-500">
                      No Image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-medium leading-tight">{art.title}</h3>
                    <p className="text-sm opacity-90">{art.artist_title || "Unknown"}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </section>
  );
}
