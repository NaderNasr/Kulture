import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import ViewInRoomModal from "./ViewInRoomModal";
import { useCart } from "../context/CartContext";
import { supabase } from "../lib/supabaseClient";

export default function PaintingDetail() {
  const { id } = useParams();
  const [art, setArt] = useState(null);
  const [showRoom, setShowRoom] = useState(false);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchArtwork() {
      const { data, error } = await supabase
        .from("artworks")
        .select("*")
        .eq("id", id)
        .single();

      if (error) console.error("Error fetching artwork:", error);
      setArt(data);
      setLoading(false);
    }

    fetchArtwork();
  }, [id]);

  if (loading)
    return (
      <section className="flex items-center justify-center h-screen text-neutral-500">
        Loading…
      </section>
    );

  if (!art)
    return (
      <section className="flex items-center justify-center h-screen text-neutral-500">
        Artwork not found.
      </section>
    );

  const roomWidthCm = 182.88; // 6 ft
  const getWidthFromDimensions = (dimStr) => {
    if (!dimStr) return null;
    const match = dimStr.match(/([\d.]+)\s*×\s*([\d.]+)/);
    return match ? parseFloat(match[2]) : null;
  };

  const artWidthCm = getWidthFromDimensions(art.dimensions);
  const relativeWidth =
    artWidthCm && artWidthCm < roomWidthCm
      ? (artWidthCm / roomWidthCm) * 100
      : 30;

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-6 pt-32 pb-24"
    >
      <div className="mb-8">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-black transition"
        >
          <ArrowLeft size={16} /> Back to Gallery
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src={art.image_url}
            alt={art.title}
            className="rounded-xl shadow-lg object-contain max-h-[80vh]"
          />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col"
        >
          <h1 className="text-4xl font-light mb-3">{art.title}</h1>
          <p className="text-neutral-600 text-lg mb-1">{art.artist}</p>
          <p className="text-sm text-neutral-500 mb-6">{art.year}</p>

          <div className="flex items-baseline gap-2 mb-6">
            <p className="text-3xl font-medium text-neutral-900">${art.price}</p>
            <p className="text-xs text-neutral-500">Limited Edition Print</p>
          </div>

          <div className="text-sm text-neutral-600 space-y-2 mb-10">
            <p>
              <span className="font-medium text-neutral-700">Medium:</span>{" "}
              {art.medium || "—"}
            </p>
            <p>
              <span className="font-medium text-neutral-700">Dimensions:</span>{" "}
              {art.dimensions || "—"}
            </p>
            <p>
              <span className="font-medium text-neutral-700">Credit:</span>{" "}
              {art.credit || "—"}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setShowRoom(true)}
              className="flex items-center gap-2 px-6 py-3 border border-neutral-400 rounded-full text-sm hover:bg-neutral-100 transition"
            >
              🖼 View in Room
            </button>

            <button
              onClick={() =>
                addToCart({
                  id: art.id,
                  title: art.title,
                  image: art.image_url,
                  artist: art.artist,
                  price: art.price,
                })
              }
              className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full text-sm hover:bg-neutral-800 transition"
            >
              <ShoppingBag size={16} /> Add to Cart
            </button>
          </div>
        </motion.div>
      </div>

      <ViewInRoomModal
        open={showRoom}
        onClose={() => setShowRoom(false)}
        imageUrl={art.image_url}
        title={art.title}
        relativeWidth={relativeWidth}
        roomTheme={art.room_theme || "default"}
        dimensions={art?.dimensions} 
      />
    </motion.section>
  );
}
