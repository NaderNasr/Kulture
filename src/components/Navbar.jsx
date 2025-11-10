import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartOverlay from "./CartOverlay";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { cartItems } = useCart();
    const [cartOpen, setCartOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            <motion.div
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="
          mx-auto max-w-6xl px-6 py-4 mt-4
          flex items-center justify-between
          rounded-3xl border border-white/30
          backdrop-blur-2xl backdrop-saturate-200
          bg-white/20
          shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]
        "
            >
                {/* Brand */}
                <div className="text-sm tracking-[0.2em] uppercase text-neutral-800 font-bold">
                    <Link to="/">kulture.</Link>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-700 font-bold">
                    <Link to="/gallery" className="hover:text-black transition">
                        Gallery
                    </Link>


                    <Link to="/about" className="hover:text-black transition">About</Link>
                    <Link to="/contact" className="hover:text-black transition">Contact</Link>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        className="relative flex items-center justify-center w-9 h-9 rounded-full border border-neutral-300 hover:bg-neutral-100/40 transition-all"
                        title="View Cart"
                    >
                        <ShoppingBag size={18} />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-medium rounded-full w-4 h-4 flex items-center justify-center">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>

                    <CartOverlay open={cartOpen} onClose={() => setCartOpen(false)} />
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden p-2 rounded-full border border-neutral-300 hover:bg-neutral-100/40 transition"
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </motion.div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="
              md:hidden absolute top-[80px] left-0 right-0 mx-4 rounded-3xl
              bg-white/30 backdrop-blur-2xl backdrop-saturate-200
              border border-white/30 shadow-lg
              p-6 flex flex-col gap-4 text-center text-neutral-800 font-medium
            "
                    >
                        <a href="#gallery" onClick={() => setMenuOpen(false)} className="hover:text-black transition">Gallery</a>
                        <a href="#artists" onClick={() => setMenuOpen(false)} className="hover:text-black transition">Artists</a>
                        <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-black transition">About</a>
                        <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-black transition">Contact</a>

                        {/* Cart in mobile */}
                        <button
                            className="relative mt-2 mx-auto flex items-center justify-center w-10 h-10 rounded-full border border-neutral-300 hover:bg-neutral-100/40 transition-all"
                            title="View Cart"
                        >
                            <ShoppingBag size={20} />
                            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-medium rounded-full w-4 h-4 flex items-center justify-center">
                                2
                            </span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
