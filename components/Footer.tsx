import React from "react";
export default function Footer() {
  return (
    <footer style={{ background: "#111", color: "#999", padding: "40px 24px", textAlign: "center" }}>
      <p style={{ fontWeight: 700, color: "#fff", marginBottom: "8px" }}>Matcha Cake</p>
      <p style={{ fontSize: "13px" }}>© {new Date().getFullYear()} Matcha Cake. All rights reserved.</p>
    </footer>
  );
}
