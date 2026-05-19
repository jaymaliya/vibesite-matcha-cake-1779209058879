"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    newsletter: false,
    giftPackaging: false,
    giftMessage: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost = totalPrice > 500 ? 0 : 99;
  const orderTotal = totalPrice + shippingCost;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    if (name === "phone") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }
    if (name === "postalCode") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 6) return;
    }
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
    }
  }

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.postalCode.trim()) newErrors.postalCode = "PIN code is required";
    else if (form.postalCode.length !== 6) newErrors.postalCode = "PIN code must be 6 digits";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    else if (form.phone.length !== 10) newErrors.phone = "Phone must be 10 digits";
    return newErrors;
  }

  async function handlePlaceOrder() {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: orderTotal }),
      });
      const order = await res.json();
      const options = {
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "Matcha Cake",
        description: "Order Payment",
        order_id: order.id,
        handler: function () {
          clearCart();
          router.push("/");
        },
        prefill: {
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#061b0e" },
      };
      if (typeof window !== "undefined" && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        clearCart();
        router.push("/");
      }
    } catch {
      clearCart();
      router.push("/");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Hanken+Grotesk:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <style>{`
          body { background-color: #ffffff; color: #1a1c1c; }
          .page-enter { animation: fadeIn 0.5s ease forwards; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
        <div className="page-enter" style={{ fontFamily: "Hanken Grotesk, sans-serif", minHeight: "100vh", backgroundColor: "#f9f9f9" }}>
          <header style={{ borderBottom: "1px solid rgba(195,200,193,0.3)", padding: "16px 24px", display: "flex", justifyContent: "center", alignItems: "center", position: "fixed", top: 0, width: "100%", zIndex: 50, backgroundColor: "rgba(249,249,249,0.8)", backdropFilter: "blur(12px)" }}>
            <button onClick={() => router.push("/")} style={{ fontFamily: "Bodoni Moda, serif", fontSize: "32px", lineHeight: "40px", letterSpacing: "0.1em", color: "#061b0e", background: "none", border: "none", cursor: "pointer" }}>
              MATCHA CAKE
            </button>
          </header>
          <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 24px 120px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh" }}>
            <h2 style={{ fontFamily: "Bodoni Moda, serif", fontSize: "48px", lineHeight: "56px", color: "#061b0e", marginBottom: "16px", textAlign: "center" }}>Your Cart is Empty</h2>
            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "18px", lineHeight: "28px", color: "#434843", marginBottom: "32px", textAlign: "center" }}>Looks like you haven't added anything yet.</p>
            <button
              onClick={() => router.push("/shop")}
              className="btn-lift"
              style={{ backgroundColor: "#061b0e", color: "#ffffff", padding: "12px 24px", border: "1px solid #061b0e", fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", letterSpacing: "0.05em", fontWeight: 600, cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1b3022"; }}
              onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#061b0e"; }}
            >
              Start Shopping
            </button>
          </main>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Hanken+Grotesk:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      <style>{`
        body { background-color: #ffffff; color: #1a1c1c; }
        .page-enter { animation: fadeIn 0.5s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .input-minimal {
          border: none;
          border-bottom: 1px solid #1b3022;
          background-color: transparent;
          padding: 12px 0;
          transition: all 0.3s ease;
          width: 100%;
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 16px;
          color: #1a1c1c;
        }
        .input-minimal:focus {
          outline: none;
          border-bottom-color: #D4AF37;
          box-shadow: 0 1px 0 0 #D4AF37;
        }
        .input-minimal.error-border {
          border-bottom-color: #ba1a1a;
          box-shadow: 0 1px 0 0 #ba1a1a;
        }
        .input-label-group {
          position: relative;
          margin-bottom: 24px;
        }
        .input-label {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          color: #434843;
          transition: all 0.3s ease;
          pointer-events: none;
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 16px;
          line-height: 24px;
        }
        .input-minimal:focus ~ .input-label,
        .input-minimal:not(:placeholder-shown) ~ .input-label {
          top: -10px;
          font-size: 12px;
          color: #D4AF37;
          letter-spacing: 0.08em;
        }
        .custom-checkbox {
          appearance: none;
          width: 20px;
          height: 20px;
          min-width: 20px;
          border: 1px solid #1b3022;
          border-radius: 2px;
          outline: none;
          cursor: pointer;
          position: relative;
          background-color: transparent;
          transition: all 0.3s ease;
        }
        .custom-checkbox:checked {
          background-color: #061b0e;
          border-color: #061b0e;
        }
        .custom-checkbox:checked::after {
          content: '';
          position: absolute;
          left: 6px;
          top: 2px;
          width: 6px;
          height: 12px;
          border: solid #D4AF37;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }
        .btn-gold-frame {
          border: 1px solid #D4AF37;
          background: transparent;
          color: #061b0e;
          padding: 12px 24px;
          transition: all 0.3s ease;
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 14px;
          letter-spacing: 0.05em;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-gold-frame:hover {
          background-color: #b4cdb8;
        }
        .btn-primary {
          background-color: #061b0e;
          color: #ffffff;
          padding: 12px 24px;
          transition: all 0.3s ease;
          border: 1px solid #061b0e;
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 14px;
          letter-spacing: 0.05em;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-primary:hover {
          background-color: #1b3022;
        }
        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .step-line {
          height: 1px;
          background-color: #c3c8c1;
          flex-grow: 1;
          margin: 0 12px;
        }
        .step-line.active {
          background-color: #D4AF37;
        }
        .error-msg {
          color: #ba1a1a;
          font-size: 12px;
          margin-top: -16px;
          margin-bottom: 8px;
          font-family: 'Hanken Grotesk', sans-serif;
        }
        .card-hover {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .card-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(6,27,14,0.1);
        }
        .btn-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(6,27,14,0.2);
        }
      `}</style>

      <div className="page-enter" style={{ fontFamily: "Hanken Grotesk, sans-serif", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
        {/* Header */}
        <header style={{ borderBottom: "1px solid rgba(195,200,193,0.3)", padding: "16px 24px", display: "flex", justifyContent: "center", alignItems: "center", position: "fixed", top: 0, width: "100%", zIndex: 50, backgroundColor: "rgba(249,249,249,0.8)", backdropFilter: "blur(12px)" }}>
          <button onClick={() => router.push("/")} style={{ fontFamily: "Bodoni Moda, serif", fontSize: "32px", lineHeight: "40px", letterSpacing: "0.1em", color: "#061b0e", background: "none", border: "none", cursor: "pointer" }}>
            MATCHA CAKE
          </button>
        </header>

        <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 24px 120px" }}>
          {/* Progress Bar */}
          <div style={{ maxWidth: "672px", margin: "0 auto 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", lineHeight: "20px", letterSpacing: "0.05em", fontWeight: 600, color: "#cba72f" }}>Cart</span>
            </div>
            <div className="step-line active"></div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", lineHeight: "20px", letterSpacing: "0.05em", fontWeight: 600, color: "#1a1c1c" }}>Shipping</span>
            </div>
            <div className="step-line"></div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", lineHeight: "20px", letterSpacing: "0.05em", fontWeight: 600, color: "#737973" }}>Payment</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }} className="lg:grid-cols-checkout">
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }}
              className="checkout-grid">

              {/* Responsive layout wrapper */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>

                {/* LEFT COLUMN */}
                <div style={{ flex: "1 1 420px", minWidth: "320px", display: "flex", flexDirection: "column", gap: "48px" }}>

                  {/* Contact */}
                  <section>
                    <h2 style={{ fontFamily: "Bodoni Moda, serif", fontSize: "32px", lineHeight: "40px", color: "#061b0e", marginBottom: "24px" }}>Contact</h2>
                    <div className="input-label-group">
                      <input
                        className={`input-minimal${errors.email ? " error-border" : ""}`}
                        id="email"
                        name="email"
                        placeholder=" "
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                      />
                      <label className="input-label" htmlFor="email">Email Address</label>
                    </div>
                    {errors.email && <p className="error-msg">{errors.email}</p>}
                    <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <input
                        className="custom-checkbox"
                        id="newsletter"
                        name="newsletter"
                        type="checkbox"
                        checked={form.newsletter}
                        onChange={handleChange}
                      />
                      <label style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", lineHeight: "24px", color: "#434843", cursor: "pointer" }} htmlFor="newsletter">
                        Email me with news and exclusive artisan offers
                      </label>
                    </div>
                  </section>

                  {/* Shipping Address */}
                  <section>
                    <h2 style={{ fontFamily: "Bodoni Moda, serif", fontSize: "32px", lineHeight: "40px", color: "#061b0e", marginBottom: "24px" }}>Shipping Address</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
                      <div className="input-label-group">
                        <input
                          className={`input-minimal${errors.firstName ? " error-border" : ""}`}
                          id="firstName"
                          name="firstName"
                          placeholder=" "
                          type="text"
                          value={form.firstName}
                          onChange={handleChange}
                        />
                        <label className="input-label" htmlFor="firstName">First Name</label>
                      </div>
                      <div className="input-label-group">
                        <input
                          className={`input-minimal${errors.lastName ? " error-border" : ""}`}
                          id="lastName"
                          name="lastName"
                          placeholder=" "
                          type="text"
                          value={form.lastName}
                          onChange={handleChange}
                        />
                        <label className="input-label" htmlFor="lastName">Last Name</label>
                      </div>
                    </div>
                    {(errors.firstName || errors.lastName) && (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px", marginTop: "-16px", marginBottom: "8px" }}>
                        <p className="error-msg" style={{ margin: 0 }}>{errors.firstName || ""}</p>
                        <p className="error-msg" style={{ margin: 0 }}>{errors.lastName || ""}</p>
                      </div>
                    )}

                    <div className="input-label-group" style={{ gridColumn: "1 / -1" }}>
                      <input
                        className={`input-minimal${errors.address ? " error-border" : ""}`}
                        id="address"
                        name="address"
                        placeholder=" "
                        type="text"
                        value={form.address}
                        onChange={handleChange}
                      />
                      <label className="input-label" htmlFor="address">Address</label>
                    </div>
                    {errors.address && <p className="error-msg">{errors.address}</p>}

                    <div className="input-label-group">
                      <input
                        className="input-minimal"
                        id="apartment"
                        name="apartment"
                        placeholder=" "
                        type="text"
                        value={form.apartment}
                        onChange={handleChange}
                      />
                      <label className="input-label" htmlFor="apartment">Apartment, suite, etc. (optional)</label>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
                      <div className="input-label-group">
                        <input
                          className={`input-minimal${errors.city ? " error-border" : ""}`}
                          id="city"
                          name="city"
                          placeholder=" "
                          type="text"
                          value={form.city}
                          onChange={handleChange}
                        />
                        <label className="input-label" htmlFor="city">City</label>
                      </div>
                      <div className="input-label-group">
                        <input
                          className={`input-minimal${errors.state ? " error-border" : ""}`}
                          id="state"
                          name="state"
                          placeholder=" "
                          type="text"
                          value={form.state}
                          onChange={handleChange}
                        />
                        <label className="input-label" htmlFor="state">State</label>
                      </div>
                    </div>
                    {(errors.city || errors.state) && (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px", marginTop: "-16px", marginBottom: "8px" }}>
                        <p className="error-msg" style={{ margin: 0 }}>{errors.city || ""}</p>
                        <p className="error-msg" style={{ margin: 0 }}>{errors.state || ""}</p>
                      </div>
                    )}

                    <div className="input-label-group">
                      <input
                        className={`input-minimal${errors.postalCode ? " error-border" : ""}`}
                        id="postalCode"
                        name="postalCode"
                        placeholder=" "
                        type="text"
                        value={form.postalCode}
                        onChange={handleChange}
                      />
                      <label className="input-label" htmlFor="postalCode">PIN Code</label>
                    </div>
                    {errors.postalCode && <p className="error-msg">{errors.postalCode}</p>}

                    <div className="input-label-group">
                      <input
                        className={`input-minimal${errors.phone ? " error-border" : ""}`}
                        id="phone"
                        name="phone"
                        placeholder=" "
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                      />
                      <label className="input-label" htmlFor="phone">Phone (10 digits)</label>
                    </div>
                    {errors.phone && <p className="error-msg">{errors.phone}</p>}
                  </section>

                  {/* Gifting Options */}
                  <section style={{ padding: "24px", border: "1px solid rgba(195,200,193,0.3)", backgroundColor: "#f9f9f9", position: "relative" }}>
                    <div style={{ position: "absolute", top: "-12px", left: "16px", backgroundColor: "#f9f9f9", padding: "0 8px" }}>
                      <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", lineHeight: "20px", letterSpacing: "0.05em", fontWeight: 600, color: "#cba72f", textTransform: "uppercase" }}>Gifting</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: "12px" }}>
                      <input
                        className="custom-checkbox"
                        id="giftPackaging"
                        name="giftPackaging"
                        type="checkbox"
                        style={{ marginTop: "4px" }}
                        checked={form.giftPackaging}
                        onChange={handleChange}
                      />
                      <div>
                        <label style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", lineHeight: "24px", color: "#061b0e", display: "block", marginBottom: "4px", cursor: "pointer" }} htmlFor="giftPackaging">
                          Add Signature Gift Packaging (+₹150)
                        </label>
                        <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", lineHeight: "20px", color: "#434843" }}>
                          Includes our bespoke velvet ribbon, embossed presentation box, and handwritten note.
                        </p>
                      </div>
                    </div>
                    <div
                      className="input-label-group"
                      style={{ marginTop: "12px", opacity: form.giftPackaging ? 1 : 0.5, pointerEvents: form.giftPackaging ? "auto" : "none" }}
                    >
                      <input
                        className="input-minimal"
                        id="giftMessage"
                        name="giftMessage"
                        placeholder=" "
                        type="text"
                        maxLength={150}
                        value={form.giftMessage}
                        onChange={handleChange}
                      />
                      <label className="input-label" htmlFor="giftMessage">Gift Message (Max 150 chars)</label>
                    </div>
                  </section>

                  {/* Navigation Actions */}
                  <div style={{ display: "flex", flexDirection: "column-reverse", gap: "12px", paddingTop: "48px", borderTop: "1px solid rgba(195,200,193,0.3)" }}
                    className="md:flex-row md:justify-between md:items-center">
                    <button
                      onClick={() => router.push("/shop")}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", letterSpacing: "0.05em", fontWeight: 600, color: "#061b0e", display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer", transition: "color 0.3s ease" }}
                      onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.color = "#cba72f"; }}
                      onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.color = "#061b0e"; }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_back</span>
                      Return to Cart
                    </button>
                    <button
                      className="btn-primary btn-lift"
                      onClick={handlePlaceOrder}
                      disabled={isSubmitting}
                      style={{ width: "100%", maxWidth: "260px" }}
                    >
                      {isSubmitting ? "Processing..." : "Place Order / Pay Now"}
                    </button>
                  </div>
                </div>

                {/* RIGHT COLUMN: Order Summary */}
                <div style={{ flex: "1 1 300px", minWidth: "280px" }}>
                  <div className="card-hover" style={{ border: "1px solid rgba(195,200,193,0.3)", backgroundColor: "#ffffff", padding: "32px", position: "sticky", top: "100px" }}>
                    <h2 style={{ fontFamily: "Bodoni Moda, serif", fontSize: "32px", lineHeight: "40px", color: "#061b0e", marginBottom: "24px" }}>Order Summary</h2>

                    {/* Items */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                      {items.map((item) => (
                        <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                          {item.image ? (
                            <div style={{ width: "64px", height: "64px", borderRadius: "4px", overflow: "hidden", flexShrink: 0, border: "1px solid rgba(195,200,193,0.3)" }}>
                              <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                              />
                            </div>
                          ) : (
                            <div style={{ width: "64px", height: "64px", borderRadius: "4px", backgroundColor: "#eeeeee", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <span className="material-symbols-outlined" style={{ color: "#737973", fontSize: "24px" }}>cake</span>
                            </div>
                          )}
                          <div style={{ flex: 1 }}>
                            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", lineHeight: "20px", fontWeight: 600, color: "#1a1c1c" }}>{item.name}</p>
                            {item.size && (
                              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", color: "#434843" }}>Size: {item.size}</p>
                            )}
                            {item.color && (
                              <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", color: "#434843" }}>Color: {item.color}</p>
                            )}
                            <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", color: "#737973" }}>Qty: {item.quantity}</p>
                          </div>
                          <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", fontWeight: 600, color: "#061b0e", whiteSpace: "nowrap" }}>
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Divider */}
                    <div style={{ height: "1px", backgroundColor: "rgba(195,200,193,0.3)", marginBottom: "16px" }}></div>

                    {/* Subtotal */}
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", color: "#434843" }}>Subtotal</span>
                      <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", color: "#1a1c1c" }}>₹{totalPrice.toLocaleString()}</span>
                    </div>

                    {/* Shipping */}
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", color: "#434843" }}>Shipping</span>
                      <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", color: shippingCost === 0 ? "#4d6453" : "#1a1c1c", fontWeight: shippingCost === 0 ? 600 : 400 }}>
                        {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                      </span>
                    </div>

                    {totalPrice <= 500 && (
                      <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", color: "#737973", marginBottom: "12px" }}>
                        Add ₹{(501 - totalPrice)} more for free shipping
                      </p>
                    )}

                    {form.giftPackaging && (
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                        <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", color: "#434843" }}>Gift Packaging</span>
                        <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", color: "#1a1c1c" }}>₹150</span>
                      </div>
                    )}

                    {/* Divider */}
                    <div style={{ height: "1px", backgroundColor: "rgba(195,200,193,0.3)", marginBottom: "16px" }}></div>

                    {/* Total */}
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                      <span style={{ fontFamily: "Bodoni Moda, serif", fontSize: "20px", color: "#061b0e" }}>Total</span>
                      <span style={{ fontFamily: "Bodoni Moda, serif", fontSize: "20px", color: "#061b0e", fontWeight: 700 }}>
                        ₹{(orderTotal + (form.giftPackaging ? 150 : 0)).toLocaleString()}
                      </span>
                    </div>

                    {/* Gold accent */}
                    <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, #D4AF37, transparent)", marginBottom: "24px" }}></div>

                    <button
                      className="btn-primary btn-lift"
                      onClick={handlePlaceOrder}
                      disabled={isSubmitting}
                      style={{ width: "100%" }}
                    >
                      {isSubmitting ? "Processing..." : "Place Order / Pay Now"}
                    </button>

                    {/* Security note */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "16px" }}>
                      <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#737973" }}>lock</span>
                      <span style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", color: "#737973", letterSpacing: "0.08em" }}>Secured with Razorpay</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid rgba(195,200,193,0.3)", padding: "24px", textAlign: "center" }}>
          <p style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", color: "#737973", letterSpacing: "0.08em" }}>
            © 2024 Matcha Cake. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  );
}