"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: "matcha-classic",
    name: "Signature Matcha Cake",
    category: "Signature Matcha",
    price: 68,
    image: "https://lh3.googleusercontent.com/aida/ALd4DhHzQMTqJjCb2hJXMk3nCuoRBJGkI7X9k7_YDaYFh6HLg3V0RXW1Y3VQ2W4T5E2k9VQOXGFv_ZGq0dGJKW6Z6dF5Bv8pExUwn-V6QqUzZN4-FqJwRh0WiU_yFP3PwJHc7JKZMJxgQ3kDvJbRUkDwsNLQrxv8wZE8RyAtF8=s0",
    description: "A translucent sage green cylindrical layered cake, dusted with ceremonial matcha.",
    badge: "Bestseller",
  },
  {
    id: "velvet-rose",
    name: "Velvet Rose Cake",
    category: "Velvet Series",
    price: 78,
    image: "https://lh3.googleusercontent.com/aida/ALd4DhHzQMTqJjCb2hJXMk3nCuoRBJGkI7X9k7_YDaYFh6HLg3V0RXW1Y3VQ2W4T5E2k9VQOXGFv_ZGq0dGJKW6Z6dF5Bv8pExUwn-V6QqUzZN4-FqJwRh0WiU_yFP3PwJHc7JKZMJxgQ3kDvJbRUkDwsNLQrxv8wZE8RyAtF8=s0",
    description: "A luxurious velvet layered rose cake with cream cheese frosting.",
    badge: "New",
  },
  {
    id: "gift-bundle-1",
    name: "Celebration Bundle",
    category: "Gifting Bundles",
    price: 120,
    image: "https://lh3.googleusercontent.com/aida/ALd4DhHzQMTqJjCb2hJXMk3nCuoRBJGkI7X9k7_YDaYFh6HLg3V0RXW1Y3VQ2W4T5E2k9VQOXGFv_ZGq0dGJKW6Z6dF5Bv8pExUwn-V6QqUzZN4-FqJwRh0WiU_yFP3PwJHc7JKZMJxgQ3kDvJbRUkDwsNLQrxv8wZE8RyAtF8=s0",
    description: "Curated gifting bundle with two mini cakes and a handwritten card.",
    badge: "Gift",
  },
  {
    id: "matcha-petit",
    name: "Matcha Petit Gâteau",
    category: "Signature Matcha",
    price: 42,
    image: "https://lh3.googleusercontent.com/aida/ALd4DhHzQMTqJjCb2hJXMk3nCuoRBJGkI7X9k7_YDaYFh6HLg3V0RXW1Y3VQ2W4T5E2k9VQOXGFv_ZGq0dGJKW6Z6dF5Bv8pExUwn-V6QqUzZN4-FqJwRh0WiU_yFP3PwJHc7JKZMJxgQ3kDvJbRUkDwsNLQrxv8wZE8RyAtF8=s0",
    description: "Individual French-style matcha petit gâteau, a refined indulgence.",
    badge: null,
  },
  {
    id: "velvet-dark",
    name: "Dark Velvet Torte",
    category: "Velvet Series",
    price: 85,
    image: "https://lh3.googleusercontent.com/aida/ALd4DhHzQMTqJjCb2hJXMk3nCuoRBJGkI7X9k7_YDaYFh6HLg3V0RXW1Y3VQ2W4T5E2k9VQOXGFv_ZGq0dGJKW6Z6dF5Bv8pExUwn-V6QqUzZN4-FqJwRh0WiU_yFP3PwJHc7JKZMJxgQ3kDvJbRUkDwsNLQrxv8wZE8RyAtF8=s0",
    description: "Deep chocolate velvet torte with gold leaf accents and ganache.",
    badge: "Limited",
  },
  {
    id: "gift-bundle-2",
    name: "Anniversary Collection",
    category: "Gifting Bundles",
    price: 155,
    image: "https://lh3.googleusercontent.com/aida/ALd4DhHzQMTqJjCb2hJXMk3nCuoRBJGkI7X9k7_YDaYFh6HLg3V0RXW1Y3VQ2W4T5E2k9VQOXGFv_ZGq0dGJKW6Z6dF5Bv8pExUwn-V6QqUzZN4-FqJwRh0WiU_yFP3PwJHc7JKZMJxgQ3kDvJbRUkDwsNLQrxv8wZE8RyAtF8=s0",
    description: "Exclusive anniversary gift set with premium matcha and velvet cakes.",
    badge: "Premium",
  },
];

const categories = ["All", "Signature Matcha", "Velvet Series", "Gifting Bundles"];

export default function ShopPage() {
  const router = useRouter();
  const { addItem, totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(Array(products.length).fill(false));

  const filteredProducts = products.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    cardRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              const next = [...prev];
              next[i] = true;
              return next;
            });
            obs.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      obs.observe(ref);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [filteredProducts.length]);

  function handleAddToCart(product: typeof products[0]) {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  }

  return (
    <div
      className="page-enter antialiased min-h-screen flex flex-col"
      style={{
        backgroundColor: "#f9f9f9",
        color: "#1a1c1c",
        fontFamily: "'Hanken Grotesk', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Hanken+Grotesk:ital,wght@0,100..900;1,100..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .page-enter { animation: pageFadeIn 0.7s ease both; }
        @keyframes pageFadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

        .card-hover { transition: box-shadow 0.3s ease, transform 0.3s ease; }
        .card-hover:hover { box-shadow: 0 8px 32px rgba(6,27,14,0.13); transform: translateY(-4px); }

        .btn-lift { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .btn-lift:hover { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(6,27,14,0.18); }
        .btn-lift:active { transform: translateY(0); }

        .card-img-zoom { overflow: hidden; }
        .card-img-zoom img { transition: transform 0.45s cubic-bezier(0.4,0,0.2,1); }
        .card-img-zoom:hover img { transform: scale(1.1); }

        .gallery-frame { position: relative; }
        .gallery-frame::after {
          content: '';
          position: absolute;
          top: 8px; left: 8px; right: -8px; bottom: -8px;
          border: 1px solid #D4AF37;
          pointer-events: none;
          z-index: 0;
        }
        .gallery-frame img { position: relative; z-index: 1; }

        .card-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .card-reveal.visible { opacity: 1; transform: translateY(0); }

        .sidebar-link { transition: padding-left 0.3s ease, background-color 0.3s ease; }
        .sidebar-link:hover { padding-left: 1.5rem; background-color: #e8e8e8; }

        .filter-pill { transition: background-color 0.25s, color 0.25s, border-color 0.25s; }

        .material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-weight: normal; font-style: normal; font-size: 24px; line-height: 1; letter-spacing: normal; text-transform: none; display: inline-block; white-space: nowrap; word-wrap: normal; direction: ltr; -webkit-font-smoothing: antialiased; }
      `}</style>

      {/* Top Nav */}
      <header
        className="fixed top-0 w-full z-50 border-b backdrop-blur-md transition-all duration-300"
        style={{
          borderColor: "rgba(195,200,193,0.3)",
          backgroundColor: "rgba(249,249,249,0.85)",
        }}
      >
        <div className="flex justify-between items-center px-6 py-4 max-w-[1280px] mx-auto w-full">
          {/* Left Nav */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex gap-6">
              {["Collections", "Gifting", "Our Story", "Bespoke"].map((item) => (
                <button
                  key={item}
                  onClick={() => router.push("/shop")}
                  className="font-semibold text-[14px] tracking-[0.05em] hover:text-[#735c00] transition-colors duration-300"
                  style={{ color: "#434843", fontFamily: "'Hanken Grotesk', sans-serif" }}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          {/* Brand */}
          <button
            onClick={() => router.push("/")}
            className="text-[32px] tracking-widest font-bold md:absolute md:left-1/2 md:-translate-x-1/2"
            style={{ color: "#061b0e", fontFamily: "'Bodoni Moda', serif", fontWeight: 400 }}
          >
            LUMIERRE CAKES
          </button>

          {/* Right Icons */}
          <div className="flex items-center gap-4" style={{ color: "#061b0e" }}>
            <button className="hover:text-[#735c00] transition-colors duration-300">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="hover:text-[#735c00] transition-colors duration-300">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <button
              className="hover:text-[#735c00] transition-colors duration-300 relative"
              onClick={() => router.push("/checkout")}
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              {totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-[10px] text-white rounded-full w-4 h-4 flex items-center justify-center font-bold"
                  style={{ backgroundColor: "#735c00" }}
                >
                  {totalItems}
                </span>
              )}
            </button>
            <button className="hover:text-[#735c00] transition-colors duration-300">
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-grow pt-[100px] pb-[120px] max-w-[1280px] mx-auto w-full px-6 flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <aside
          className="hidden lg:flex flex-col gap-2 h-full w-64 border-r border-[#c3c8c1] pr-6 py-8"
          style={{ backgroundColor: "#f9f9f9" }}
        >
          <div className="mb-8 pl-4">
            <h2
              className="text-[32px] leading-[40px]"
              style={{ fontFamily: "'Bodoni Moda', serif", color: "#061b0e" }}
            >
              Curation
            </h2>
            <p className="text-[16px] leading-[24px] mt-2" style={{ color: "#434843" }}>
              Artisan Patisserie
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-[16px]" style={{ color: "#061b0e" }}>
            <button
              onClick={() => { setActiveCategory("All"); }}
              className={`sidebar-link flex items-center gap-4 px-4 py-3 rounded-r-full font-bold text-left ${activeCategory === "All" ? "bg-[#e8e0ba] text-[#686344]" : "text-[#434843] hover:bg-[#e8e8e8]"}`}
            >
              <span className="material-symbols-outlined">bakery_dining</span>
              Shop All
            </button>
            <button
              onClick={() => setActiveCategory("Signature Matcha")}
              className={`sidebar-link flex items-center gap-4 px-4 py-3 rounded-r-full text-left ${activeCategory === "Signature Matcha" ? "bg-[#e8e0ba] text-[#686344] font-bold" : "text-[#434843] hover:bg-[#e8e8e8]"}`}
            >
              <span className="material-symbols-outlined">eco</span>
              Signature Matcha
            </button>
            <button
              onClick={() => setActiveCategory("Velvet Series")}
              className={`sidebar-link flex items-center gap-4 px-4 py-3 rounded-r-full text-left ${activeCategory === "Velvet Series" ? "bg-[#e8e0ba] text-[#686344] font-bold" : "text-[#434843] hover:bg-[#e8e8e8]"}`}
            >
              <span className="material-symbols-outlined">diamond</span>
              Velvet Series
            </button>
            <button
              onClick={() => setActiveCategory("Gifting Bundles")}
              className={`sidebar-link flex items-center gap-4 px-4 py-3 rounded-r-full text-left ${activeCategory === "Gifting Bundles" ? "bg-[#e8e0ba] text-[#686344] font-bold" : "text-[#434843] hover:bg-[#e8e8e8]"}`}
            >
              <span className="material-symbols-outlined">redeem</span>
              Gifting Bundles
            </button>
            <button
              onClick={() => router.push("/")}
              className="sidebar-link flex items-center gap-4 px-4 py-3 rounded-r-full text-[#434843] hover:bg-[#e8e8e8] text-left"
            >
              <span className="material-symbols-outlined">local_shipping</span>
              Order Tracking
            </button>
          </nav>

          {/* Filters */}
          <div className="mt-12 pl-4">
            <h3
              className="text-[12px] leading-[16px] tracking-[0.08em] font-semibold uppercase mb-4"
              style={{ color: "#061b0e", fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Filters
            </h3>

            <div className="mb-6">
              <h4 className="text-[16px] mb-2" style={{ color: "#434843" }}>Occasion</h4>
              <div className="flex flex-col gap-2">
                {["Gifting", "Celebration", "Everyday", "Wedding"].map((occ) => (
                  <label key={occ} className="flex items-center gap-2 cursor-pointer group">
                    <div
                      className="relative w-4 h-4 border border-[#737973] rounded-sm flex items-center justify-center"
                      style={{ transition: "border-color 0.2s" }}
                    >
                      <input
                        type="checkbox"
                        className="opacity-0 absolute inset-0 cursor-pointer peer"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setActiveFilter((prev) => [...prev, occ]);
                          } else {
                            setActiveFilter((prev) => prev.filter((f) => f !== occ));
                          }
                        }}
                      />
                      <span
                        className="material-symbols-outlined text-[14px] text-[#735c00] opacity-0 peer-checked:opacity-100 transition-opacity"
                        style={{ fontSize: "14px" }}
                      >
                        check
                      </span>
                    </div>
                    <span
                      className="text-[16px] group-hover:text-[#735c00] transition-colors"
                      style={{ color: "#061b0e" }}
                    >
                      {occ}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-[16px] mb-2" style={{ color: "#434843" }}>Price Range</h4>
              <div className="flex flex-col gap-2">
                {["Under $50", "$50–$100", "$100–$200", "$200+"].map((range) => (
                  <label key={range} className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative w-4 h-4 border border-[#737973] rounded-sm flex items-center justify-center">
                      <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer peer" />
                      <span
                        className="material-symbols-outlined text-[#735c00] opacity-0 peer-checked:opacity-100 transition-opacity"
                        style={{ fontSize: "14px" }}
                      >
                        check
                      </span>
                    </div>
                    <span
                      className="text-[16px] group-hover:text-[#735c00] transition-colors"
                      style={{ color: "#061b0e" }}
                    >
                      {range}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Content */}
        <div className="flex-1 py-8">
          {/* Page Title + Filter Pills */}
          <div className="mb-8">
            <h1
              className="text-[48px] leading-[56px] tracking-[-0.01em] mb-2"
              style={{ fontFamily: "'Bodoni Moda', serif", color: "#061b0e" }}
            >
              Our Collection
            </h1>
            <p className="text-[16px] leading-[24px] mb-6" style={{ color: "#434843" }}>
              Handcrafted artisan cakes, made with ceremony-grade ingredients.
            </p>

            {/* Mobile Filter Pills */}
            <div className="flex flex-wrap gap-2 lg:hidden mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`filter-pill px-4 py-2 rounded-full border text-[12px] font-semibold tracking-[0.08em] uppercase ${
                    activeCategory === cat
                      ? "bg-[#061b0e] text-white border-[#061b0e]"
                      : "bg-white text-[#434843] border-[#c3c8c1] hover:border-[#735c00]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Desktop Filter Pills Row */}
            <div className="hidden lg:flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`filter-pill px-4 py-2 rounded-full border text-[12px] font-semibold tracking-[0.08em] uppercase ${
                    activeCategory === cat
                      ? "bg-[#061b0e] text-white border-[#061b0e]"
                      : "bg-white text-[#434843] border-[#c3c8c1] hover:border-[#735c00]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <p className="text-[14px] mb-6" style={{ color: "#737973" }}>
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </p>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="material-symbols-outlined text-[64px] mb-4" style={{ color: "#c3c8c1" }}>
                sentiment_dissatisfied
              </span>
              <p className="text-[24px]" style={{ fontFamily: "'Bodoni Moda', serif", color: "#434843" }}>
                No products found
              </p>
              <p className="text-[16px] mt-2" style={{ color: "#737973" }}>
                Try a different category or filter.
              </p>
              <button
                onClick={() => setActiveCategory("All")}
                className="btn-lift mt-6 px-6 py-3 rounded-full text-white text-[14px] font-semibold"
                style={{ backgroundColor: "#061b0e" }}
              >
                View All
              </button>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              {filteredProducts.map((product, i) => (
                <div
                  key={product.id}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className={`card-hover card-reveal bg-white rounded-xl overflow-hidden border border-[#c3c8c1] flex flex-col${visibleCards[i] ? " visible" : ""}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  {/* Image */}
                  <div className="card-img-zoom relative w-full aspect-square bg-[#1b3022]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const el = e.currentTarget as HTMLImageElement;
                        el.onerror = null;
                        el.style.display = "none";
                        const parent = el.parentElement;
                        if (parent) {
                          parent.style.background = "linear-gradient(135deg, #1b3022 0%, #061b0e 100%)";
                          parent.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;flex-direction:column;gap:12px;"><div style="width:80px;height:80px;border-radius:50%;background:rgba(180,205,184,0.15);display:flex;align-items:center;justify-content:center;"><span style="font-size:40px;">🍵</span></div><p style="color:#b4cdb8;font-family:'Bodoni Moda',serif;font-size:16px;text-align:center;padding:0 16px;">Matcha Cake</p></div>`;
                        }
                      }}
                    />
                    {product.badge && (
                      <span
                        className="absolute top-3 left-3 px-2 py-1 text-[11px] font-bold tracking-widest rounded-full uppercase"
                        style={{ backgroundColor: "#D4AF37", color: "#061b0e" }}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col flex-1 p-5 gap-3">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-1" style={{ color: "#735c00" }}>
                        {product.category}
                      </p>
                      <h3
                        className="text-[20px] leading-[28px]"
                        style={{ fontFamily: "'Bodoni Moda', serif", color: "#061b0e" }}
                      >
                        {product.name}
                      </h3>
                      <p className="text-[14px] leading-[20px] mt-1" style={{ color: "#434843" }}>
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#c3c8c1]">
                      <span
                        className="text-[22px] font-semibold"
                        style={{ fontFamily: "'Bodoni Moda', serif", color: "#061b0e" }}
                      >
                        ${product.price}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => router.push("/product")}
                          className="px-3 py-2 rounded-full border border-[#c3c8c1] text-[12px] font-semibold tracking-[0.05em] hover:border-[#735c00] hover:text-[#735c00] transition-colors duration-200"
                          style={{ color: "#434843" }}
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="btn-lift px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.05em] text-white transition-all duration-200"
                          style={{
                            backgroundColor: addedIds[product.id] ? "#364c3c" : "#061b0e",
                            minWidth: "90px",
                          }}
                        >
                          {addedIds[product.id] ? "Added ✓" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Featured Banner */}
          <div
            className="mt-16 rounded-xl overflow-hidden relative flex items-center justify-between p-10"
            style={{
              background: "linear-gradient(135deg, #1b3022 0%, #061b0e 100%)",
              minHeight: "200px",
            }}
          >
            <div className="z-10">
              <p
                className="text-[12px] tracking-[0.15em] uppercase mb-2"
                style={{ color: "#D4AF37", fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                Bespoke Orders
              </p>
              <h3
                className="text-[32px] leading-[40px] text-white mb-4"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                Commission a Custom Cake
              </h3>
              <p className="text-[16px] mb-6" style={{ color: "#b4cdb8" }}>
                Work with our artisans to create a one-of-a-kind masterpiece.
              </p>
              <button
                onClick={() => router.push("/")}
                className="btn-lift px-6 py-3 rounded-full text-[14px] font-semibold tracking-[0.05em] text-[#061b0e]"
                style={{ backgroundColor: "#D4AF37" }}
              >
                Start Bespoke Order
              </button>
            </div>
            <div
              className="absolute right-8 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full opacity-10"
              style={{ backgroundColor: "#D4AF37" }}
            />
            <div
              className="absolute right-16 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-5"
              style={{ backgroundColor: "#b4cdb8" }}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="border-t border-[#c3c8c1] py-12 px-6"
        style={{ backgroundColor: "#f9f9f9" }}
      >
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <p
              className="text-[24px] tracking-widest mb-2"
              style={{ fontFamily: "'Bodoni Moda', serif", color: "#061b0e" }}
            >
              LUMIERRE CAKES
            </p>
            <p className="text-[14px]" style={{ color: "#434843" }}>
              Artisan Patisserie · Est. 2018
            </p>
          </div>
          <div className="flex gap-12">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.1em] uppercase mb-3" style={{ color: "#735c00" }}>
                Shop
              </p>
              <div className="flex flex-col gap-2">
                {["All Cakes", "Matcha Series", "Velvet Series", "Gifting"].map((item) => (
                  <button
                    key={item}
                    onClick={() => router.push("/shop")}
                    className="text-[14px] text-left hover:text-[#735c00] transition-colors"
                    style={{ color: "#434843" }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[12px] font-semibold tracking-[0.1em] uppercase mb-3" style={{ color: "#735c00" }}>
                Info
              </p>
              <div className="flex flex-col gap-2">
                {["Our Story", "Bespoke", "FAQ", "Contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => router.push("/")}
                    className="text-[14px] text-left hover:text-[#735c00] transition-colors"
                    style={{ color: "#434843" }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto mt-10 pt-6 border-t border-[#c3c8c1] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[12px]" style={{ color: "#737973" }}>
            © 2024 Lumierre Cakes. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <button
                key={item}
                onClick={() => router.push("/")}
                className="text-[12px] hover:text-[#735c00] transition-colors"
                style={{ color: "#737973" }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}