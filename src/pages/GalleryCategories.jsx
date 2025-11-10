import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function GalleryCategories() {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch unique categories from a few artworks
  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch(
        "https://api.artic.edu/api/v1/artworks?limit=40&fields=category_titles"
      );
      const data = await res.json();
      const unique = new Set();

      data.data.forEach((art) => {
        if (art.category_titles && art.category_titles.length > 0) {
          art.category_titles.forEach((cat) => unique.add(cat));
        }
      });

      setCategories(Array.from(unique).slice(0, 8)); // limit for UI
    }

    fetchCategories();
  }, []);

  async function loadCategoryArtworks(category) {
    setLoading(true);
    setSelected(category);
    try {
      const res = await fetch(
        `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(
          category
        )}&fields=id,title,image_id,artist_title,date_display&limit=12`
      );
      const data = await res.json();
      setArtworks(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen bg-neutral-50 px-6 md:px-12 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-900">
          Explore by Category
        </h1>
        <p className="text-neutral-600 mt-4 text-lg max-w-2xl mx-auto">
          Select a category to view curated artworks.
        </p>
      </motion.div>

      {/* 🧭 Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => loadCategoryArtworks(cat)}
            className={`px-5 py-2.5 rounded-full border text-sm font-medium transition-all ${
              selected === cat
                ? "bg-black text-white border-black"
                : "border-neutral-300 hover:border-black text-neutral-700"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* 🖼️ Artworks Grid */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex justify-center items-center text-neutral-500 py-20"
          >
            Loading {selected}…
          </motion.div>
        ) : selected && artworks.length > 0 ? (
          <motion.div
            key={selected}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {artworks.map((art) => {
              const imageUrl = art.image_id
                ? `https://www.artic.edu/iiif/2/${art.image_id}/full/843,/0/default.jpg`
                : null;

              return (
                <motion.div
                  key={art.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all"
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
                      <h3 className="text-lg font-medium">{art.title}</h3>
                      <p className="text-sm opacity-90">
                        {art.artist_title || "Unknown"}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        ) : selected ? (
          <p className="text-center text-neutral-500 py-20">
            No artworks found for “{selected}”.
          </p>
        ) : (
          <p className="text-center text-neutral-500">Select a category above to view artworks.</p>
        )}
      </AnimatePresence>
    </section>
  );
}
