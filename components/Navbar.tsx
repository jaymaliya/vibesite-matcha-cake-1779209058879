"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgePulse(true);
      const t = setTimeout(() => setBadgePulse(false), 400);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const navLinks = [
    { label: "Collections", href: "/shop" },
    { label: "Gifting", href: "/shop?category=gifting" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,600&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap');
        .navbar-logo {
          font-family: 'Bodoni Moda', Georgia, serif;
          letter-spacing: 0.15em;
          font-size: 20px;
          line-height: 1.2;
        }
        .navbar-link {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .badge-pulse {
          animation: badgePop 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97);
        }
        @keyframes badgePop {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.5); }
          70%  { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .mobile-menu-enter {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
          opacity: 0;
        }
        .mobile-menu-open {
          max-height: 400px;
          opacity: 1;
        }
        .nav-link-hover {
          position: relative;
        }
        .nav-link-hover::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #D4AF37;
          transition: width 0.25s ease;
        }
        .nav-link-hover:hover::after {
          width: 100%;
        }
      `}</style>

      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: "rgba(249,249,249,0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(195,200,193,0.35)",
          transition: "box-shadow 0.3s ease",
          boxShadow: scrolled
            ? "0 4px 24px rgba(6,27,14,0.08), 0 1px 4px rgba(6,27,14,0.04)"
            : "none",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 64,
          }}
        >
          {/* Left: Search icon */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 80 }}>
            <button
              aria-label="Search"
              onClick={() => router.push("/shop")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                color: "#061b0e",
                display: "flex",
                alignItems: "center",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#735c00")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#061b0e")}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" />
              </svg>
            </button>
          </div>

          {/* Center: Logo */}
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              textDecoration: "none",
            }}
          >
            <span
              className="navbar-logo"
              style={{ color: "#061b0e", fontWeight: 400 }}
            >
              MATCHA CAKE
            </span>
          </button>

          {/* Right: Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 80, justifyContent: "flex-end" }}>
            {/* Wishlist */}
            <button
              aria-label="Wishlist"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                color: "#061b0e",
                display: "flex",
                alignItems: "center",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#735c00")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#061b0e")}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>

            {/* Cart */}
            <button
              aria-label={`Cart (${totalItems} items)`}
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                color: "#061b0e",
                display: "flex",
                alignItems: "center",
                position: "relative",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#735c00")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#061b0e")}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totalItems > 0 && (
                <span
                  className={badgePulse ? "badge-pulse" : ""}
                  style={{
                    position: "absolute",
                    top: -4,
                    right: -4,
                    backgroundColor: "#ba1a1a",
                    color: "#fff",
                    borderRadius: "9999px",
                    minWidth: 17,
                    height: 17,
                    fontSize: 10,
                    fontWeight: 700,
                    fontFamily: "'Hanken Grotesk', sans-serif",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    lineHeight: 1,
                    padding: "0 3px",
                    pointerEvents: "none",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Account */}
            <button
              aria-label="Account"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                color: "#061b0e",
                display: "flex",
                alignItems: "center",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#735c00")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#061b0e")}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>

            {/* Hamburger (mobile) */}
            <button
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                color: "#061b0e",
                display: "flex",
                alignItems: "center",
              }}
              className="md:hidden"
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="3" y1="7" x2="21" y2="7" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="17" x2="21" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav
          className="hidden md:flex"
          style={{
            justifyContent: "center",
            gap: 32,
            padding: "8px 24px",
            borderTop: "1px solid rgba(195,200,193,0.18)",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => router.push(link.href)}
              className="nav-link-hover navbar-link"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#434843",
                padding: "2px 0",
                transition: "color 0.2s",
                position: "relative",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#061b0e")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#434843")}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => router.push("/shop")}
            className="navbar-link"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#061b0e",
              borderBottom: "1.5px solid #D4AF37",
              paddingBottom: 2,
              fontWeight: 700,
            }}
          >
            Shop
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu-enter md:hidden${menuOpen ? " mobile-menu-open" : ""}`}
          style={{
            borderTop: menuOpen ? "1px solid rgba(195,200,193,0.3)" : "none",
            backgroundColor: "rgba(249,249,249,0.97)",
          }}
        >
          <div
            style={{
              padding: "8px 24px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {[...navLinks, { label: "Shop", href: "/shop" }].map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  router.push(link.href);
                  setMenuOpen(false);
                }}
                className="navbar-link"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#434843",
                  textAlign: "left",
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(195,200,193,0.25)",
                  transition: "color 0.2s",
                  width: "100%",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#061b0e")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#434843")}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                router.push("/checkout");
                setMenuOpen(false);
              }}
              style={{
                marginTop: 8,
                backgroundColor: "#061b0e",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                padding: "12px 24px",
                fontFamily: "'Hanken Grotesk', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                transition: "background-color 0.2s",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d1="M16 10a4 4 0 0 1-8 0" />
              </svg>
              View Cart{totalItems > 0 ? ` (${totalItems})` : ""}
            </button>
          </div>
        </div>
      </header>

      {/* Spacer so content doesn't hide under fixed navbar */}
      <div style={{ height: 104 }} />
    </>
  );
}