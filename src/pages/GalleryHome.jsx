import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function GalleryHome() {
  const [artworksByCategory, setArtworksByCategory] = useState({});
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      const { data, error } = await supabase
        .from("artworks")
        .select("*")
        .order("category", { ascending: true });

      if (error) {
        console.error(error);
        return;
      }

      // Group by category
      const grouped = data.reduce((acc, art) => {
        if (!acc[art.category]) acc[art.category] = [];
        acc[art.category].push(art);
        return acc;
      }, {});

      setArtworksByCategory(grouped);
      setCategories(Object.keys(grouped));
      setLoading(false);
    }

    fetchAll();
  }, []);

  if (loading)
    return (
      <section className="flex items-center justify-center min-h-screen bg-neutral-50">
        <p className="text-neutral-500 text-lg">Loading gallery...</p>
      </section>
    );

  return (
    <section className="min-h-screen bg-neutral-50 px-6 md:px-12 py-32 space-y-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-900">
          Explore Our Collections
        </h1>
        <p className="text-neutral-600 mt-4 text-lg max-w-2xl mx-auto">
          Browse by category and discover hand-picked artworks from Supabase.
        </p>
      </div>

      {categories.map((cat) => (
        <motion.div
          key={cat}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium text-neutral-900">{cat}</h2>
            <Link
              to={`/gallery/${encodeURIComponent(cat)}`}
              className="text-sm text-neutral-600 hover:text-black transition"
            >
              View More →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {artworksByCategory[cat]?.slice(0, 4).map((art) => (
              <Link
                key={art.id}
                to={`/painting/${art.id}`}
                className="rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all group"
              >
                <img
                  src={art.image_url}
                  alt={art.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-3">
                  <h3 className="text-sm font-medium text-neutral-800 truncate">
                    {art.title}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {art.artist || "Unknown"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
