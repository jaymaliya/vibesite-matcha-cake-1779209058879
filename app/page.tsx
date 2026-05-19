"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function HomePage() {
  const router = useRouter();
  const { items, addItem, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap');
      @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

      .page-enter { animation: pageEnter 0.7s ease forwards; }
      @keyframes pageEnter { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

      .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
      .reveal.visible { opacity: 1; transform: translateY(0); }

      .btn-lift { transition: transform 0.2s ease, box-shadow 0.2s ease; }
      .btn-lift:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(6,27,14,0.18); }

      .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
      .card-hover:hover { transform: scale(1.03); box-shadow: 0 12px 36px rgba(6,27,14,0.12); }

      .gold-border { border-color: #D4AF37; }
      .gold-text { color: #D4AF37; }
      .gold-bg { background-color: #D4AF37; }
      .ambient-shadow { box-shadow: 0 8px 30px rgba(27, 48, 34, 0.04); }
      .sage-overlay { background-color: rgba(129, 153, 134, 0.8); backdrop-filter: blur(16px); }
      .gallery-frame { border: 1px solid #D4AF37; padding: 8px; }

      .material-symbols-outlined {
        font-family: 'Material Symbols Outlined';
        font-weight: normal;
        font-style: normal;
        font-size: 24px;
        line-height: 1;
        letter-spacing: normal;
        text-transform: none;
        display: inline-block;
        white-space: nowrap;
        word-wrap: normal;
        direction: ltr;
        -webkit-font-feature-settings: 'liga';
        font-feature-settings: 'liga';
        -webkit-font-smoothing: antialiased;
        user-select: none;
      }

      body { overflow-x: hidden; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const cakeProducts = [
    {
      id: "matcha-classic",
      name: "Signature Matcha Cake",
      price: 85,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBncxyNijy96eKN2yNhvY8UG59yRxrQRR8l955rIH_DUKWTV8erLN70bvmGv5MrYjlxswauvuYo6bHl1UOQg86W0_Y2S3emqsRPcjYpEiJ0PwtoFvReyXaL2EcyFVK5TELfsaTvX4XiD2BawlawEQIN01ajfn1Ub0VqkeJKMSO1h_avrA6iawpAMJEvuMVl-V1xytTAiTQZf_BJkRxsuwCNUqLi9yg7waaVzHIsy8pv2osubGt_Edzh_weB7YiDleCpops0TaypgpTE",
      description: "Translucent sage green layers with ceremonial grade matcha",
    },
    {
      id: "gold-leaf",
      name: "Gold Leaf Edition",
      price: 145,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOM4U1UfWvEyzuVefeCODNrF41ewHY5KE_76OE_8W_ES1okjivFkMnKO56k0-k0HSzW-VZ2CIOfbRfX7--nCsRk99Z-dQxByi5LtaRXsxK5lUJpPzv02r_RGVUfEXCcFyYiwe_Ye6S1s-1JAxN1GIWSnQx-GpL0rCqkdRcPhA_NXZjHmcv1v-6eLAB6YYSkaqE3N_se6BE0iHG3uy4REIpYV_1RQR8rJxHz-nrWJmr-IFWL1aWPnMEWgpHZ97oTNCwS1SGs-9qUAJT",
      description: "Adorned with hand-placed 24k edible gold leaf",
    },
    {
      id: "bespoke-gift",
      name: "Bespoke Gift Box",
      price: 195,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9bodOqoAu3z-oLIuVbtaCTG4ZgjWENaur49UqJuztjNasyfvb18GiRL-MBv2Ieff1MxHXn4v2pMXp1-peNSyRKh6tVOyjIrff4EgLAmQb4igbR_IYtsEOkrzrvY7ke72j-ofR7MPTE0xRH9qp0iFSL1XR-TPEZDfrrGo1Ar0O98vcvpR3seM57Lkin_383qirrTh_A9hrLCE-mX-wB8faFuvBjw9nDTJvJMzMUj25tqRk9oiQh4T_JMLsZ8mi3s0NdAWhabMmcAPQ",
      description: "Full gifting experience with botanical packaging",
    },
  ];

  return (
    <div
      className="page-enter bg-[#f9f9f9] text-[#1a1c1c] overflow-x-hidden"
      style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
    >
      {/* Header */}
      <header
        className="fixed top-0 w-full z-50 border-b border-[#c3c8c1]/30"
        style={{
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(249,249,249,0.8)",
        }}
      >
        <div className="flex justify-between items-center px-6 py-4 max-w-[1280px] mx-auto w-full">
          <div className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[#061b0e] hover:text-[#735c00] transition-colors duration-300 cursor-pointer"
              style={{ fontSize: "24px" }}
            >
              search
            </span>
          </div>
          <button
            onClick={() => router.push("/")}
            className="font-['Bodoni_Moda'] text-[32px] leading-[40px] tracking-widest text-[#061b0e] text-center hover:text-[#735c00] transition-colors duration-300"
          >
            LUMIERRE CAKES
          </button>
          <div className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[#061b0e] hover:text-[#735c00] transition-colors duration-300 cursor-pointer"
              style={{ fontSize: "24px" }}
            >
              favorite
            </span>
            <button
              className="relative"
              onClick={() => setCartOpen(!cartOpen)}
            >
              <span
                className="material-symbols-outlined text-[#061b0e] hover:text-[#735c00] transition-colors duration-300 cursor-pointer"
                style={{ fontSize: "24px" }}
              >
                shopping_bag
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#735c00] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
            <span
              className="material-symbols-outlined text-[#061b0e] hover:text-[#735c00] transition-colors duration-300 cursor-pointer"
              style={{ fontSize: "24px" }}
            >
              person
            </span>
          </div>
        </div>
        {/* Navigation Links Desktop */}
        <nav className="hidden md:flex justify-center gap-8 py-2 border-t border-[#c3c8c1]/10">
          <button
            onClick={() => router.push("/shop")}
            className="text-[#434843] hover:text-[#735c00] transition-colors duration-300 text-[14px] leading-[20px] tracking-[0.05em] font-semibold"
          >
            Collections
          </button>
          <button
            onClick={() => router.push("/shop")}
            className="text-[#061b0e] border-b border-[#735c00] font-bold pb-1 text-[14px] leading-[20px] tracking-[0.05em]"
          >
            Gifting
          </button>
          <button
            onClick={() => router.push("/")}
            className="text-[#434843] hover:text-[#735c00] transition-colors duration-300 text-[14px] leading-[20px] tracking-[0.05em] font-semibold"
          >
            Our Story
          </button>
          <button
            onClick={() => router.push("/shop")}
            className="text-[#434843] hover:text-[#735c00] transition-colors duration-300 text-[14px] leading-[20px] tracking-[0.05em] font-semibold"
          >
            Bespoke
          </button>
        </nav>
      </header>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div
            className="flex-1 bg-black/40"
            onClick={() => setCartOpen(false)}
          />
          <div className="w-full max-w-sm bg-[#f9f9f9] h-full shadow-2xl flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-[#c3c8c1]/30">
              <h2
                className="text-[24px] text-[#061b0e]"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                Your Bag
              </h2>
              <button onClick={() => setCartOpen(false)}>
                <span className="material-symbols-outlined text-[#061b0e]">
                  close
                </span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-12 text-[#434843]">
                  <span
                    className="material-symbols-outlined text-6xl block mb-4 text-[#c3c8c1]"
                    style={{ fontSize: "64px" }}
                  >
                    shopping_bag
                  </span>
                  <p>Your bag is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 mb-6 border-b border-[#c3c8c1]/20 pb-6"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-[#061b0e] text-sm">
                        {item.name}
                      </p>
                      <p className="text-[#735c00] text-sm">
                        £{item.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            item.quantity > 1
                              ? addItem({ ...item, quantity: -1 })
                              : removeItem(item.id)
                          }
                          className="w-6 h-6 border border-[#c3c8c1] rounded flex items-center justify-center text-sm hover:bg-[#eeeeee]"
                        >
                          −
                        </button>
                        <span className="text-sm">{item.quantity}</span>
                        <button
                          onClick={() => addItem({ ...item, quantity: 1 })}
                          className="w-6 h-6 border border-[#c3c8c1] rounded flex items-center justify-center text-sm hover:bg-[#eeeeee]"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-[#ba1a1a] text-xs hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-[#c3c8c1]/30">
                <div className="flex justify-between mb-4">
                  <span className="font-semibold text-[#061b0e]">Total</span>
                  <span className="font-semibold text-[#061b0e]">
                    £{totalPrice.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    router.push("/checkout");
                  }}
                  className="btn-lift w-full bg-[#061b0e] text-white py-4 rounded text-[14px] tracking-[0.05em] font-semibold hover:bg-[#1b3022] transition-colors duration-300"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <main className="pt-[140px] md:pt-[160px]">
        {/* Hero Section */}
        <section className="max-w-[1280px] mx-auto px-6 mb-[120px] reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center min-h-[70vh]">
            {/* Left Content */}
            <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1 mt-8 lg:mt-0">
              <h1
                className="text-[#061b0e] mb-6 leading-tight"
                style={{
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "clamp(32px, 5vw, 64px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                  fontWeight: "400",
                }}
              >
                Artisanal Confections for the Discerning Giver
              </h1>
              <p
                className="text-[18px] leading-[28px] text-[#434843] mb-12 max-w-md"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                Experience the epitome of slow luxury. Each creation is a
                masterpiece of culinary artistry, designed to elevate your
                moments of celebration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="btn-lift bg-[#061b0e] text-white text-[14px] leading-[20px] tracking-[0.05em] font-semibold px-8 py-4 rounded hover:bg-[#1b3022] transition-colors duration-300 w-full sm:w-auto"
                  onClick={() => router.push("/shop")}
                >
                  Explore Collections
                </button>
                <button
                  className="border border-[#D4AF37] text-[#061b0e] text-[14px] leading-[20px] tracking-[0.05em] font-semibold px-8 py-4 rounded hover:bg-[#f3f3f4] transition-colors duration-300 w-full sm:w-auto"
                  onClick={() => router.push("/shop")}
                >
                  Bespoke Inquiries
                </button>
              </div>
            </div>
            {/* Right Image */}
            <div className="lg:col-span-7 relative h-[50vh] lg:h-[80vh] w-full order-1 lg:order-2 flex items-center justify-center">
              <div
                className="relative w-full max-w-2xl aspect-square"
                style={{ border: "1px solid #D4AF37", padding: "8px" }}
              >
                <img
                  alt="A translucent, multi-layered matcha cake in a minimalist setting"
                  className="w-full h-full object-cover rounded-sm"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBncxyNijy96eKN2yNhvY8UG59yRxrQRR8l955rIH_DUKWTV8erLN70bvmGv5MrYjlxswauvuYo6bHl1UOQg86W0_Y2S3emqsRPcjYpEiJ0PwtoFvReyXaL2EcyFVK5TELfsaTvX4XiD2BawlawEQIN01ajfn1Ub0VqkeJKMSO1h_avrA6iawpAMJEvuMVl-V1xytTAiTQZf_BJkRxsuwCNUqLi9yg7waaVzHIsy8pv2osubGt_Edzh_weB7YiDleCpops0TaypgpTE"
                />
              </div>
            </div>
          </div>
        </section>

        {/* The Gifting Experience */}
        <section className="bg-[#1b3022] py-[120px] px-6 text-[#819986] relative overflow-hidden reveal">
          {/* Decorative Gold Accent */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
            style={{ backgroundColor: "#D4AF37" }}
          />
          <div className="max-w-[1280px] mx-auto text-center z-10 relative">
            <span
              className="text-[12px] leading-[16px] tracking-[0.08em] font-medium uppercase block mb-3"
              style={{ color: "#D4AF37", fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Curated Deliveries
            </span>
            <h2
              className="text-white mb-12"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: "56px",
                letterSpacing: "-0.01em",
                fontWeight: "400",
              }}
            >
              The Gifting Experience
            </h2>
            <p
              className="text-[18px] leading-[28px] text-[#819986] max-w-2xl mx-auto mb-12"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Beyond the cake itself, the presentation is an event. Delivered
              in our signature botanical packaging with personalized,
              hand-written notes on archival paper.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {/* Bento Item 1 */}
              <div
                className="card-hover backdrop-blur-sm p-8 rounded-lg text-left flex flex-col h-full transition-colors duration-300 group cursor-pointer"
                style={{
                  backgroundColor: "rgba(249,249,249,0.05)",
                  border: "1px solid rgba(249,249,249,0.1)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor =
                    "rgba(249,249,249,0.1)")
                }
                onClick={() => router.push("/shop")}
              >
                <span
                  className="material-symbols-outlined mb-6"
                  style={{ fontSize: "40px", color: "#D4AF37" }}
                >
                  featured_seasonal_and_gifts
                </span>
                <h3
                  className="text-white text-[24px] mb-4"
                  style={{ fontFamily: "'Bodoni Moda', serif" }}
                >
                  Signature Packaging
                </h3>
                <p
                  className="text-[16px] leading-[24px] text-[#819986] flex-grow"
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                >
                  Our velvet-lined boxes are designed to protect and present
                  each cake as a precious jewel.
                </p>
              </div>
              {/* Bento Item 2 (Image Focus) */}
              <div
                className="relative rounded-lg overflow-hidden group cursor-pointer"
                style={{ height: "256px" }}
                onClick={() => router.push("/product")}
              >
                <div
                  className="absolute inset-0 z-10 transition-all duration-500 group-hover:bg-[rgba(6,27,14,0.2)]"
                  style={{ backgroundColor: "rgba(6,27,14,0.4)" }}
                />
                <img
                  alt="Gift Packaging"
                  className="w-full h-full object-cover absolute inset-0 transform group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9bodOqoAu3z-oLIuVbtaCTG4ZgjWENaur49UqJuztjNasyfvb18GiRL-MBv2Ieff1MxHXn4v2pMXp1-peNSyRKh6tVOyjIrff4EgLAmQb4igbR_IYtsEOkrzrvY7ke72j-ofR7MPTE0xRH9qp0iFSL1XR-TPEZDfrrGo1Ar0O98vcvpR3seM57Lkin_383qirrTh_A9hrLCE-mX-wB8faFuvBjw9nDTJvJMzMUj25tqRk9oiQh4T_JMLsZ8mi3s0NdAWhabMmcAPQ"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <h3
                    className="text-white text-[24px]"
                    style={{ fontFamily: "'Bodoni Moda', serif" }}
                  >
                    The Unboxing
                  </h3>
                </div>
              </div>
              {/* Bento Item 3 */}
              <div
                className="card-hover backdrop-blur-sm p-8 rounded-lg text-left flex flex-col h-full transition-colors duration-300 group cursor-pointer"
                style={{
                  backgroundColor: "rgba(249,249,249,0.05)",
                  border: "1px solid rgba(249,249,249,0.1)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor =
                    "rgba(249,249,249,0.1)")
                }
                onClick={() => router.push("/shop")}
              >
                <span
                  className="material-symbols-outlined mb-6"
                  style={{ fontSize: "40px", color: "#D4AF37" }}
                >
                  local_shipping
                </span>
                <h3
                  className="text-white text-[24px] mb-4"
                  style={{ fontFamily: "'Bodoni Moda', serif" }}
                >
                  White-Glove Delivery
                </h3>
                <p
                  className="text-[16px] leading-[24px] text-[#819986] flex-grow"
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                >
                  Temperature-controlled couriers ensure your confection
                  arrives in flawless condition, exactly when promised.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Craft */}
        <section className="max-w-[1280px] mx-auto px-6 py-[120px] reveal">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div style={{ border: "1px solid #D4AF37", padding: "8px" }}>
              <img
                alt="Decorating Cake"
                className="w-full h-auto object-cover rounded"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOM4U1UfWvEyzuVefeCODNrF41ewHY5KE_76OE_8W_ES1okjivFkMnKO56k0-k0HSzW-VZ2CIOfbRfX7--nCsRk99Z-dQxByi5LtaRXsxK5lUJpPzv02r_RGVUfEXCcFyYiwe_Ye6S1s-1JAxN1GIWSnQx-GpL0rCqkdRcPhA_NXZjHmcv1v-6eLAB6YYSkaqE3N_se6BE0iHG3uy4REIpYV_1RQR8rJxHz-nrWJmr-IFWL1aWPnMEWgpHZ97oTNCwS1SGs-9qUAJT"
              />
            </div>
            <div className="md:pl-12 lg:pl-24 mt-8 md:mt-0">
              <span
                className="text-[12px] leading-[16px] tracking-[0.08em] font-medium uppercase block mb-3"
                style={{
                  color: "#D4AF37",
                  fontFamily: "'Hanken Grotesk', sans-serif",
                }}
              >
                The Atelier
              </span>
              <h2
                className="text-[#061b0e] mb-6"
                style={{
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: "56px",
                  letterSpacing: "-0.01em",
                  fontWeight: "400",
                }}
              >
                Where Art Meets Confection
              </h2>
              <p
                className="text-[18px] leading-[28px] text-[#434843] mb-6"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                Our master pâtissiers spend years perfecting the delicate
                balance of flavour, texture, and visual artistry. Every detail
                — from the sourcing of ceremonial-grade matcha to the
                placement of each edible gold leaf — is an act of devotion.
              </p>
              <p
                className="text-[18px] leading-[28px] text-[#434843] mb-8"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                We believe a cake should not merely be tasted, but experienced
                — a memory made edible.
              </p>
              <button
                className="btn-lift border border-[#D4AF37] text-[#061b0e] text-[14px] leading-[20px] tracking-[0.05em] font-semibold px-8 py-4 rounded hover:bg-[#f3f3f4] transition-colors duration-300"
                onClick={() => router.push("/shop")}
              >
                Discover Our Process
              </button>
            </div>
          </div>
        </section>

        {/* Product Collection */}
        <section className="bg-[#f3f3f4] py-[120px] px-6 reveal">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-12">
              <span
                className="text-[12px] leading-[16px] tracking-[0.08em] font-medium uppercase block mb-3"
                style={{
                  color: "#D4AF37",
                  fontFamily: "'Hanken Grotesk', sans-serif",
                }}
              >
                The Collection
              </span>
              <h2
                className="text-[#061b0e]"
                style={{
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: "56px",
                  letterSpacing: "-0.01em",
                  fontWeight: "400",
                }}
              >
                Curated Selections
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cakeProducts.map((product) => (
                <div
                  key={product.id}
                  className="card-hover bg-white rounded-lg overflow-hidden ambient-shadow cursor-pointer group"
                  onClick={() => router.push("/product")}
                >
                  <div className="relative overflow-hidden h-64">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#061b0e]/0 group-hover:bg-[#061b0e]/10 transition-all duration-300" />
                  </div>
                  <div className="p-6" style={{ border: "0 solid #D4AF37" }}>
                    <div className="flex justify-between items-start mb-2">
                      <h3
                        className="text-[#061b0e] text-[20px]"
                        style={{ fontFamily: "'Bodoni Moda', serif" }}
                      >
                        {product.name}
                      </h3>
                      <span
                        className="text-[14px] font-semibold tracking-wide"
                        style={{ color: "#D4AF37" }}
                      >
                        £{product.price}
                      </span>
                    </div>
                    <p
                      className="text-[14px] text-[#434843] mb-6"
                      style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                    >
                      {product.description}
                    </p>
                    <div className="flex gap-3">
                      <button
                        className="flex-1 bg-[#061b0e] text-white text-[12px] tracking-[0.08em] font-medium py-3 rounded hover:bg-[#1b3022] transition-colors duration-300"
                        onClick={(e) => {
                          e.stopPropagation();
                          addItem({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.image,
                          });
                          setCartOpen(true);
                        }}
                      >
                        ADD TO BAG
                      </button>
                      <button
                        className="border border-[#D4AF37] text-[#061b0e] text-[12px] tracking-[0.08em] font-medium px-4 py-3 rounded hover:bg-[#f3f3f4] transition-colors duration-300"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push("/product");
                        }}
                      >
                        VIEW
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <button
                className="btn-lift border border-[#061b0e] text-[#061b0e] text-[14px] leading-[20px] tracking-[0.05em] font-semibold px-12 py-4 rounded hover:bg-[#061b0e] hover:text-white transition-all duration-300"
                onClick={() => router.push("/shop")}
              >
                View Full Collection
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-[1280px] mx-auto px-6 py-[120px] reveal">
          <div className="text-center mb-12">
            <span
              className="text-[12px] leading-[16px] tracking-[0.08em] font-medium uppercase block mb-3"
              style={{
                color: "#D4AF37",
                fontFamily: "'Hanken Grotesk', sans-serif",
              }}
            >
              Testimonials
            </span>
            <h2
              className="text-[#061b0e]"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: "56px",
                letterSpacing: "-0.01em",
                fontWeight: "400",
              }}
            >
              Words from Our Patrons
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "An absolutely transcendent experience. The matcha cake was the centrepiece of our anniversary — a true work of art.",
                author: "Arabella M.",
                location: "London",
              },
              {
                quote:
                  "The packaging alone moved me to tears. Gifting a Lumierre cake is like gifting a piece of history.",
                author: "Sebastian K.",
                location: "Edinburgh",
              },
              {
                quote:
                  "I have tasted confections across Paris and Tokyo. Nothing compares to the delicacy and intention found here.",
                author: "Yuki T.",
                location: "Tokyo",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="card-hover p-8 rounded-lg"
                style={{
                  border: "1px solid #c3c8c1",
                  boxShadow: "0 8px 30px rgba(27, 48, 34, 0.04)",
                }}
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span
                      key={j}
                      className="text-[#D4AF37] text-lg mr-1"
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p
                  className="text-[16px] leading-[24px] text-[#434843] mb-6 italic"
                  style={{ fontFamily: "'Bodoni Moda', serif" }}
                >
                  "{testimonial.quote}"
                </p>
                <div>
                  <p
                    className="font-semibold text-[#061b0e] text-[14px]"
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                  >
                    {testimonial.author}
                  </p>
                  <p
                    className="text-[12px] text-[#434843]"
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                  >
                    {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter / CTA Banner */}
        <section
          className="py-[120px] px-6 text-center reveal"
          style={{ backgroundColor: "#061b0e" }}
        >
          <div className="max-w-[640px] mx-auto">
            <span
              className="text-[12px] leading-[16px] tracking-[0.08em] font-medium uppercase block mb-3"
              style={{
                color: "#D4AF37",
                fontFamily: "'Hanken Grotesk', sans-serif",
              }}
            >
              Join the Circle
            </span>
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: "56px",
                letterSpacing: "-0.01em",
                fontWeight: "400",
              }}
            >
              Be the First to Know
            </h2>
            <p
              className="text-[18px] leading-[28px] text-[#819986] mb-10"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Receive invitations to private tastings, seasonal launches, and
              the latest from our atelier.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent border border-[#D4AF37]/40 text-white placeholder-[#819986] px-5 py-4 rounded text-[14px] focus:outline-none focus:border-[#D4AF37] transition-colors duration-300"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              />
              <button
                className="btn-lift bg-[#D4AF37] text-[#061b0e] text-[14px] leading-[20px] tracking-[0.05em] font-semibold px-8 py-4 rounded hover:bg-[#e5c84a] transition-colors duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="py-16 px-6"
          style={{
            backgroundColor: "#0b2013",
            borderTop: "1px solid rgba(212,175,55,0.2)",
          }}
        >
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-1">
                <button
                  onClick={() => router.push("/")}
                  className="font-['Bodoni_Moda'] text-[24px] tracking-widest text-white mb-4 block hover:text-[#D4AF37] transition-colors duration-300"
                  style={{ fontFamily: "'Bodoni Moda', serif" }}
                >
                  LUMIERRE CAKES
                </button>
                <p
                  className="text-[14px] text-[#819986] leading-[20px]"
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                >
                  Artisanal confections crafted with devotion. Est. 2018.
                </p>
              </div>
              {[
                {
                  title: "Collections",
                  links: [
                    { label: "Signature Cakes", path: "/shop" },
                    { label: "Seasonal Editions", path: "/shop" },
                    { label: "Bespoke Creations", path: "/shop" },
                    { label: "Gift Sets", path: "/shop" },
                  ],
                },
                {
                  title: "Gifting",
                  links: [
                    { label: "Corporate Gifting", path: "/shop" },
                    { label: "Wedding", path: "/shop" },
                    { label: "Personal Occasions", path: "/shop" },
                    { label: "Delivery Info", path: "/shop" },
                  ],
                },
                {
                  title: "The House",
                  links: [
                    { label: "Our Story", path: "/" },
                    { label: "The Atelier", path: "/" },
                    { label: "Press", path: "/" },
                    { label: "Contact", path: "/" },
                  ],
                },
              ].map((col) => (
                <div key={col.title}>
                  <h4
                    className="text-[12px] tracking-[0.08em] font-medium uppercase text-[#D4AF37] mb-4"
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                  >
                    {col.title}
                  </h4>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <button
                          onClick={() => router.push(link.path)}
                          className="text-[14px] text-[#819986] hover:text-white transition-colors duration-300"
                          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div
              className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
              style={{ borderColor: "rgba(212,175,55,0.15)" }}
            >
              <p
                className="text-[12px] text-[#434843]"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                © 2024 Lumierre Cakes. All rights reserved.
              </p>
              <div className="flex gap-6">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => router.push("/")}
                      className="text-[12px] text-[#434843] hover:text-[#819986] transition-colors duration-300"
                      style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}