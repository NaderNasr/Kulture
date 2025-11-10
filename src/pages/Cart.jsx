import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart();

  const total = cartItems.reduce((acc, i) => acc + (parseFloat(i.price) || 0), 0);
  const shippingFee = 30;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-5xl mx-auto px-6 pt-32 pb-24"
    >
      {/* Back link */}
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-black transition"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>

      <h1 className="text-4xl font-light mb-10">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center text-neutral-500 mt-20">
          <p className="mb-4">Your cart is empty.</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-black text-white rounded-full text-sm hover:bg-neutral-800 transition"
          >
            Explore Artworks
          </Link>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="md:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p className="text-sm text-neutral-500">{item.artist}</p>
                    <p className="text-sm text-neutral-600 mt-1">
                      ${item.price}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-neutral-400 hover:text-black"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 h-fit">
              <h2 className="text-lg font-medium mb-4">Order Summary</h2>
              <div className="flex justify-between text-sm mb-2">
                <span>Subtotal</span>
                <span>${Number(total).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-6">
                <span>Shipping</span>
                <span>{Number(total).toFixed(2) < 50? shippingFee : "Free"}</span>
              </div>
              <div className="flex justify-between text-base font-medium mb-6">
                <span>Total</span>
                <span>${Number(total).toFixed(2) < 50? Number(total + shippingFee).toFixed(2) : Number(total).toFixed(2)}</span>
              </div>

              <button
                onClick={clearCart}
                className="w-full py-3 bg-black text-white text-sm rounded-full hover:bg-neutral-800 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </motion.section>
  );
}
