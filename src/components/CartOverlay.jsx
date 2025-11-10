import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { X } from "lucide-react";

export default function CartOverlay({ open, onClose }) {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const total = cartItems.reduce((acc, i) => acc + (i.price || 0), 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="bg-white w-full sm:w-[400px] h-full p-6 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-medium">Your Cart</h2>
              <button onClick={onClose} className="text-neutral-500 hover:text-black">
                <X size={20} />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-neutral-500 text-sm text-center mt-20">
                Your cart is empty.
              </p>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 border-b pb-3"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-14 h-14 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-neutral-500">{item.artist}</p>
                      </div>
                      <div className="text-sm font-medium">
                        ${item.price}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-black text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t mt-6">
                  <div className="flex justify-between mb-4 text-sm">
                    <span>Total</span>
                    <span className="font-medium">${total.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={clearCart}
                    className="w-full text-sm py-3 bg-black text-white rounded-full hover:bg-neutral-800 transition"
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
