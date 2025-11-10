import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient";
import { ArrowLeft } from "lucide-react";

export default function CategoryGallery() {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      setLoading(true);
      const { data, error } = await supabase
        .from("artworks")
        .select("*")
        .eq("category", decodedCategory)
        .order("year", { ascending: false });

        console.log(data)

      if (error) {
        console.error("Error loading category artworks:", error);
        setArtworks([]);
      } else {
        setArtworks(data || []);
      }
      setLoading(false);
    }

    fetchCategory();
  }, [decodedCategory]);

  if (loading) {
    return (
      <section className="flex items-center justify-center min-h-screen bg-neutral-50">
        <p className="text-neutral-500 text-lg">Loading {decodedCategory}…</p>
      </section>
    );
  }

  return (
    <motion.section
      className="min-h-screen bg-neutral-50 px-6 md:px-12 pt-28 pb-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Back */}
      <div className="mb-6">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-black transition"
        >
          <ArrowLeft size={16} />
          Back to Gallery
        </Link>
      </div>

      {/* Heading */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-900">
          {decodedCategory}
        </h1>
        <p className="text-neutral-600 mt-2">
          Viewing all artworks in this collection.
        </p>
      </div>

      {/* Grid */}
      {artworks.length === 0 ? (
        <p className="text-neutral-500">No artworks found in this category.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {artworks.map((art, i) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: i * 0.02 }}
            >
              <Link
                to={`/painting/${art.id}`}
                className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all"
              >
                {art.image_url ? (
                  <img
                    src={art.image_url}
                    alt={art.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-64 bg-neutral-200 flex items-center justify-center text-neutral-500 text-xs">
                    No Image
                  </div>
                )}
                <div className="p-3">
                  <h3 className="text-sm font-medium text-neutral-900 truncate">
                    {art.title}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {art.artist || "Unknown Artist"}
                  </p>
                  {art.price && (
                    <p className="mt-1 text-xs font-semibold text-neutral-900">
                      ${art.price}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
