import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PaintingDetail from "./components/PaintingDetail";
import Cart from "./pages/Cart";
import ARViewer from "./pages/ARViewer";
import ScrollToTop from "./components/ScrollToTop";
import GalleryHome from "./pages/GalleryHome";
import CategoryGallery from "./pages/CategoryGallery";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";


export default function App() {
  return (
    <div className="font-[Inter] text-neutral-800 bg-white min-h-screen">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/painting/:id" element={<PaintingDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/ar/:id" element={<ARViewer />} />
        <Route path="/gallery" element={<GalleryHome />} />
        <Route path="/gallery/:category" element={<CategoryGallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}
