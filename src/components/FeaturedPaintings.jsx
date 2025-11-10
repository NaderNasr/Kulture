import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function FeaturedPaintings() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        // ✅ Fetch artworks that are marked as featured
        const { data, error } = await supabase
          .from("artworks")
          .select("id, title, artist, image_url, category, dimensions, price")
          .eq("featured", true)
          .order("year", { ascending: false })
          .limit(8);

        if (error) throw error;
        setArtworks(data || []);
      } catch (err) {
        console.error("Supabase fetch error:", err);
        setError("Failed to load featured artworks.");
      } finally {
        setLoading(false);
      }
    }

    fetchFeatured();
  }, []);

   useEffect(() => {
    if (!artworks.length) return;

    const imagePromises = artworks.map(
      (a) =>
        new Promise((resolve) => {
          const img = new Image();
          img.src = a.image_url;
          img.onload = img.onerror = resolve;
        })
    );

    Promise.all(imagePromises).then(() => setImagesLoaded(true));
  }, [artworks]);

  if (loading)
    return (
      <section className="flex items-center justify-center min-h-[200px] text-neutral-500">
        Loading featured artworks…
      </section>
    );

  if (error)
    return (
      <section className="flex items-center justify-center min-h-[200px] text-red-500">
        {error}
      </section>
    );

  if (artworks.length === 0)
    return (
      <section className="flex items-center justify-center min-h-[200px] text-neutral-400">
        No featured artworks yet.
      </section>
    );

  return (
    <section className="px-6 md:px-12 py-24 bg-white">
      {/* Section heading */}
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-light tracking-tight text-neutral-900"
        >
          Featured Artworks
        </motion.h2>
        <p className="text-neutral-600 mt-3 text-lg">
          Curated highlights from our collection — updated in real time.
        </p>
      </div>

      {/* Artwork grid */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {artworks.map((art, i) => (
          <motion.div
            key={art.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
          >
            <Link
              to={`/painting/${art.id}`}
              className="group rounded-2xl overflow-hidden bg-neutral-50 shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative">
                {art.image_url ? (
                  <img
                    src={art.image_url}
                    alt={art.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-64 bg-neutral-200 flex items-center justify-center text-neutral-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-base font-medium text-neutral-800 truncate">
                  {art.title}
                </h3>
                <p className="text-sm text-neutral-500">
                  {art.artist || ""}
                </p>
                {art.price && (
                  <p className="mt-2 text-sm text-black font-semibold">
                    ${art.price}
                  </p>
                )}
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* View all button */}
      <div className="flex justify-center mt-12">
        <Link
          to="/gallery"
          className="px-8 py-3 border border-black rounded-full text-sm uppercase tracking-wider hover:bg-black hover:text-white transition"
        >
          View All
        </Link>
      </div>
    </section>
  );
}
