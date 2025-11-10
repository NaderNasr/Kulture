import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ROOM_BACKGROUNDS = {
  dark: "https://plus.unsplash.com/premium_photo-1661765778256-169bf5e561a6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  minimal: "https://plus.unsplash.com/premium_photo-1661765778256-169bf5e561a6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  warm: "https://plus.unsplash.com/premium_photo-1661765778256-169bf5e561a6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  gallery: "https://plus.unsplash.com/premium_photo-1661765778256-169bf5e561a6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  default: "/room-bg.jpg",
};

export default function ViewInRoomModal({
  open,
  onClose,
  imageUrl,
  title,
  dimensions, // e.g. "40 × 50 cm"
  relativeWidth = 24,
  roomTheme = "default",
}) {
  // ✅ Hooks should always be called at the top
  const [showBlueprint, setShowBlueprint] = useState(false);
console.log("Dimensions value:", dimensions);
  const { widthVal, heightVal, unit } = useMemo(() => {
    if (!dimensions) return { widthVal: null, heightVal: null, unit: "" };
    const match = dimensions.match(
      /(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)(?:\s*(cm|in|mm|ft))?/i
    );
    return {
      widthVal: match ? match[1] : null,
      heightVal: match ? match[2] : null,
      unit: match && match[3] ? match[3] : "cm",
    };
  }, []);

 

  // ✅ Return null AFTER hooks are declared
  if (!open || !imageUrl) return null;

  const bgSrc = ROOM_BACKGROUNDS[roomTheme] || ROOM_BACKGROUNDS.default;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* click outside to close */}
        <div onClick={onClose} className="absolute inset-0 cursor-pointer" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative bg-white rounded-xl overflow-hidden shadow-2xl max-w-5xl w-full mx-6"
        >
          {/* close */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 text-neutral-600 hover:text-black text-sm z-50"
          >
            ← Back
          </button>

          {/* room container */}
          {/* <div className="relative w-full aspect-[1/0.8] bg-neutral-100 overflow-hidden flex items-center justify-center"> */}
          <div className="relative w-full max-w-5xl mx-auto bg-neutral-100 overflow-hidden flex items-center justify-center" style={{ height: "100vh" }}>

            {/* background */}
            <img
              src={bgSrc}
              alt="Room"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* painting wrapper */}
            <div
              onClick={() => setShowBlueprint((p) => !p)}
              className="absolute rounded-md shadow-lg cursor-pointer group"
              style={{
                width: `${relativeWidth}%`,
                maxWidth: "220px",
                // aspectRatio: "3 / 4",
                top: "28%",
                left: "55%",
                transform: "translate(-50%, -50%)",
              }}
            >
              <img
                src={imageUrl}
                alt={title}
                className={`object-cover w-full h-full rounded-md transition duration-300 ${
                  showBlueprint ? "opacity-50" : "opacity-100"
                }`}
                style={{
                  filter:
                    "drop-shadow(0px 10px 15px rgba(0,0,0,0.25)) contrast(1.02)",
                }}
              />

              {/* blueprint overlay */}
              <AnimatePresence>
                {showBlueprint && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 border-2 border-sky-500/80 rounded-md flex items-center justify-center text-sky-400 font-medium text-xs"
                  >
                    <div className="absolute inset-0">
                      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-sky-400/40" />
                      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-sky-400/40" />
                    </div>

                    {widthVal && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-sky-600/80 text-white px-2 py-1 rounded-full text-[10px]">
                        Width: {widthVal} {unit}
                      </div>
                    )}

                    {heightVal && (
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-sky-600/80 text-white px-2 py-1 rounded-full text-[10px] rotate-90 origin-center">
                        Height: {heightVal} {unit}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* scale label */}
            <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 text-[10px] text-neutral-700 tracking-wide bg-white/80 px-3 py-1 rounded-full">
              Wall reference: 6 ft
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
