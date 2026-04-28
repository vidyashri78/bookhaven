import { useState } from "react";
import BookCard from "../components/BookCard";
import { books, authors } from "../data/books";
import "../styles/Pages.css";

/* ══════════════════════════════════
   FAQ Page
══════════════════════════════════ */
export function FAQPage({ setActivePage }) {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "How do I place an order?", a: "Browse our collection, add books to your cart, and proceed to checkout. You can also use the 'Make Order' option in the Help menu to place a direct order." },
    { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards, UPI, net banking, and cash on delivery for orders within India." },
    { q: "How long does delivery take?", a: "Standard delivery takes 3–5 business days. Express delivery (1–2 days) is available for most metro cities." },
    { q: "Can I return a book?", a: "Yes! We offer hassle-free returns within 30 days of delivery. The book must be in its original condition." },
    { q: "Do you offer gift wrapping?", a: "Yes, gift wrapping is available for ₹49 per order. You can select this option at checkout." },
    { q: "How do I track my order?", a: "Once your order is shipped, you'll receive a tracking link via email and SMS. You can also check your order status in 'Placed Orders'." },
    { q: "Is the BookHaven Club free?", a: "Yes, joining is free! Members earn points on every purchase and get exclusive discounts and early access to new arrivals." },
    { q: "Can I cancel an order?", a: "Orders can be cancelled within 12 hours of placement. After that, please wait for delivery and initiate a return." },
  ];
  return (
    <div className="page">
      <div className="page-hero">
        <h1>❓ Frequently Asked Questions</h1>
        <p>Find quick answers to the most common questions</p>
      </div>
      <div className="container" style={{ maxWidth: 780, padding: "56px 24px 80px" }}>
        <div className="gold-line" />
        <h2 className="section-title" style={{ marginBottom: 32 }}>Common Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((f, i) => (
            <div key={i} className="faq-item" onClick={() => setOpen(open === i ? null : i)}>
              <div className="faq-question">
                <span>{f.q}</span>
                <span className="faq-chevron" style={{ transform: open === i ? "rotate(180deg)" : "none" }}>▼</span>
              </div>
              {open === i && <div className="faq-answer">{f.a}</div>}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, background: "var(--cream)", borderRadius: 16, padding: 32, textAlign: "center", border: "1px solid rgba(62,39,35,0.08)" }}>
          <div style={{ fontSize: "2rem", marginBottom: 12 }}>🤔</div>
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", marginBottom: 8 }}>Still have questions?</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: 20, fontSize: "0.9rem" }}>Our team is happy to help you out</p>
          <button className="btn-primary" onClick={() => setActivePage("contact")}>Contact Us</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Shipping Info Page
══════════════════════════════════ */
export function ShippingPage() {
  const zones = [
    { zone: "Metro Cities", cities: "Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata", standard: "2–3 days", express: "Next day", cost: "Free above ₹499" },
    { zone: "Tier 2 Cities", cities: "Pune, Ahmedabad, Jaipur, Lucknow, Surat, Kochi", standard: "3–4 days", express: "1–2 days", cost: "Free above ₹699" },
    { zone: "Rest of India", cities: "All other pin codes", standard: "5–7 days", express: "2–3 days", cost: "Free above ₹999" },
  ];
  return (
    <div className="page">
      <div className="page-hero">
        <h1>📦 Shipping Information</h1>
        <p>Delivery timelines, costs, and everything you need to know</p>
      </div>
      <div className="container" style={{ padding: "56px 24px 80px" }}>
        <div className="gold-line" />
        <h2 className="section-title" style={{ marginBottom: 8 }}>Delivery Zones & Timelines</h2>
        <p className="section-subtitle" style={{ marginBottom: 36 }}>We ship across India with reliable partners</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 48 }}>
          {zones.map((z, i) => (
            <div key={i} className="shipping-card">
              <div className="shipping-card-zone">{z.zone}</div>
              <div className="shipping-card-cities">{z.cities}</div>
              <div className="shipping-card-grid">
                <div className="shipping-stat"><span className="shipping-stat-label">Standard</span><span className="shipping-stat-value">🚚 {z.standard}</span></div>
                <div className="shipping-stat"><span className="shipping-stat-label">Express</span><span className="shipping-stat-value">⚡ {z.express}</span></div>
                <div className="shipping-stat"><span className="shipping-stat-label">Free Shipping</span><span className="shipping-stat-value">🎁 {z.cost}</span></div>
              </div>
            </div>
          ))}
        </div>
        <div className="gold-line" />
        <h2 className="section-title" style={{ marginBottom: 24 }}>Packaging & Handling</h2>
        <div className="help-info-grid">
          {[
            { icon: "📚", title: "Bubble Wrapped", desc: "Every book is carefully bubble-wrapped to prevent damage during transit." },
            { icon: "🌱", title: "Eco Packaging", desc: "We use recycled and biodegradable packaging materials wherever possible." },
            { icon: "🔍", title: "Quality Check", desc: "Each order is inspected before dispatch to ensure you receive a perfect copy." },
            { icon: "📍", title: "Live Tracking", desc: "Real-time tracking updates sent via SMS and email from dispatch to doorstep." },
          ].map((item, i) => (
            <div key={i} className="help-info-card">
              <div className="help-info-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Returns Page
══════════════════════════════════ */
export function ReturnsPage({ setActivePage }) {
  const steps = [
    { icon: "📋", title: "Initiate Return", desc: "Go to 'Placed Orders', select the order, and click 'Request Return' within 30 days of delivery." },
    { icon: "📦", title: "Pack the Book", desc: "Place the book in its original packaging or any sturdy box. Include your order ID slip." },
    { icon: "🚚", title: "Schedule Pickup", desc: "We'll arrange a free pickup from your address within 2 business days." },
    { icon: "💰", title: "Get Refund", desc: "Refund is processed within 5–7 business days after we receive and inspect the book." },
  ];
  return (
    <div className="page">
      <div className="page-hero">
        <h1>↩️ Returns & Refunds</h1>
        <p>Hassle-free 30-day return policy — no questions asked</p>
      </div>
      <div className="container" style={{ padding: "56px 24px 80px" }}>
        <div className="gold-line" />
        <h2 className="section-title" style={{ marginBottom: 8 }}>How to Return</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>Four simple steps to get your refund</p>
        <div className="returns-steps">
          {steps.map((s, i) => (
            <div key={i} className="return-step">
              <div className="return-step-num">{i + 1}</div>
              <div className="return-step-icon">{s.icon}</div>
              <h4 className="return-step-title">{s.title}</h4>
              <p className="return-step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ background: "var(--cream)", borderRadius: 16, padding: 32, marginTop: 48, border: "1px solid rgba(62,39,35,0.08)" }}>
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", marginBottom: 16 }}>Return Policy Details</h3>
          {[
            ["Return window", "30 days from delivery date"],
            ["Condition required", "Unused, undamaged, original packaging preferred"],
            ["Refund method", "Original payment method or store credit"],
            ["Refund timeline", "5–7 business days after item received"],
            ["Free pickup", "Available across all serviceable pin codes"],
            ["Non-returnable", "Personalized / gift-wrapped items, damaged by customer"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", gap: 16, padding: "10px 0", borderBottom: "1px solid rgba(62,39,35,0.06)", fontSize: "0.9rem" }}>
              <span style={{ fontWeight: 700, minWidth: 160, color: "var(--brown-deep)" }}>{k}</span>
              <span style={{ color: "var(--text-muted)" }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button className="btn-primary" onClick={() => setActivePage("placed-orders")}>View My Orders</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Gift Cards Page
══════════════════════════════════ */
export function GiftCardsPage() {
  const [selected, setSelected] = useState(500);
  const [custom, setCustom] = useState("");
  const [recipient, setRecipient] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const amounts = [250, 500, 1000, 2000, 5000];
  const finalAmount = custom ? parseInt(custom) : selected;

  const handleSend = () => {
    if (recipient.name && recipient.email && finalAmount >= 100) setSent(true);
  };

  return (
    <div className="page">
      <div className="page-hero">
        <h1>🎁 Gift Cards</h1>
        <p>Give the joy of reading — the perfect gift for every book lover</p>
      </div>
      <div className="container" style={{ maxWidth: 860, padding: "56px 24px 80px" }}>
        {sent ? (
          <div style={{ textAlign: "center", padding: "80px 24px" }}>
            <div style={{ fontSize: "4rem", marginBottom: 20 }}>🎉</div>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", marginBottom: 12 }}>Gift Card Sent!</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>A ₹{finalAmount} gift card has been sent to {recipient.email}</p>
            <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            <div>
              <div className="gold-line" />
              <h2 className="section-title" style={{ marginBottom: 24 }}>Choose Amount</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
                {amounts.map(a => (
                  <button key={a} onClick={() => { setSelected(a); setCustom(""); }}
                    style={{ padding: "10px 20px", borderRadius: 10, border: "2px solid", cursor: "pointer", fontWeight: 700, fontSize: "0.95rem", transition: "all 0.2s",
                      borderColor: selected === a && !custom ? "var(--gold)" : "rgba(62,39,35,0.15)",
                      background: selected === a && !custom ? "var(--gold)" : "transparent",
                      color: selected === a && !custom ? "var(--brown-deep)" : "var(--text)" }}>
                    ₹{a}
                  </button>
                ))}
              </div>
              <div className="form-group">
                <label className="form-label">Or enter custom amount (min ₹100)</label>
                <input type="number" placeholder="e.g. 1500" value={custom} min={100}
                  onChange={e => { setCustom(e.target.value); setSelected(null); }}
                  style={{ maxWidth: 200 }} />
              </div>
              <div style={{ marginTop: 24, padding: 20, background: "var(--cream)", borderRadius: 12, border: "1px solid rgba(62,39,35,0.08)" }}>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: 4 }}>Gift Card Value</div>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "2.2rem", fontWeight: 700, color: "var(--brown-deep)" }}>
                  ₹{finalAmount || "—"}
                </div>
              </div>
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                {["Valid for 1 year from date of purchase", "Redeemable on all books & formats", "Transferable — share with anyone", "No expiry on store credit conversion"].map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--gold)" }}>✓</span>{t}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="gold-line" />
              <h2 className="section-title" style={{ marginBottom: 24 }}>Send to Someone</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Recipient Name</label>
                  <input type="text" placeholder="Riya Kapoor" value={recipient.name}
                    onChange={e => setRecipient(r => ({ ...r, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Recipient Email</label>
                  <input type="email" placeholder="riya@email.com" value={recipient.email}
                    onChange={e => setRecipient(r => ({ ...r, email: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Personal Message (optional)</label>
                  <textarea placeholder="Happy Birthday! Enjoy your reading 📚" value={recipient.message}
                    onChange={e => setRecipient(r => ({ ...r, message: e.target.value }))}
                    style={{ minHeight: 100 }} />
                </div>
                <button className="btn-primary" onClick={handleSend}
                  style={{ opacity: (!recipient.name || !recipient.email || !finalAmount) ? 0.5 : 1 }}>
                  🎁 Send Gift Card
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   BookHaven Club Page
══════════════════════════════════ */
export function ClubPage({ setActivePage }) {
  const tiers = [
    { name: "Reader", icon: "📖", points: "0–999", perks: ["5% discount on all orders", "Birthday surprise", "Monthly newsletter"], color: "#8B7355" },
    { name: "Bookworm", icon: "🐛", points: "1,000–4,999", perks: ["10% discount on all orders", "Free standard shipping", "Early access to sales", "Exclusive reading guides"], color: "var(--gold)" },
    { name: "Bibliophile", icon: "🏆", points: "5,000+", perks: ["15% discount on all orders", "Free express shipping", "Priority customer support", "Signed author copies", "Quarterly gift hamper"], color: "#C9A227" },
  ];
  return (
    <div className="page">
      <div className="page-hero">
        <h1>📘 BookHaven Club</h1>
        <p>Earn points, unlock rewards, and celebrate your love of reading</p>
      </div>
      <div className="container" style={{ padding: "56px 24px 80px" }}>
        <div className="gold-line" />
        <h2 className="section-title" style={{ marginBottom: 8 }}>Membership Tiers</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>The more you read, the more you earn</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 56 }}>
          {tiers.map((t, i) => (
            <div key={i} className="club-tier-card" style={{ borderTop: `4px solid ${t.color}` }}>
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>{t.icon}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--brown-deep)", marginBottom: 4 }}>{t.name}</h3>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: 20, fontWeight: 600 }}>{t.points} pts</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {t.perks.map((p, j) => (
                  <div key={j} style={{ display: "flex", gap: 8, fontSize: "0.83rem", color: "var(--text-muted)" }}>
                    <span style={{ color: t.color }}>✓</span>{p}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="gold-line" />
        <h2 className="section-title" style={{ marginBottom: 24 }}>How to Earn Points</h2>
        <div className="help-info-grid">
          {[
            { icon: "🛒", title: "Purchase Books", desc: "Earn 1 point for every ₹10 spent on any order." },
            { icon: "⭐", title: "Write Reviews", desc: "Get 50 bonus points for every verified review you submit." },
            { icon: "👥", title: "Refer a Friend", desc: "Earn 200 points when a friend signs up using your referral link." },
            { icon: "🎂", title: "Birthday Bonus", desc: "Receive 100 bonus points on your birthday every year." },
          ].map((item, i) => (
            <div key={i} className="help-info-card">
              <div className="help-info-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <button className="btn-primary" onClick={() => setActivePage("make-order")}>Start Earning — Shop Now</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Make Order Page
══════════════════════════════════ */
export function MakeOrderPage({ setActivePage }) {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [step, setStep] = useState(1); // 1=select, 2=details, 3=confirm
  const [details, setDetails] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "", payment: "cod" });
  const [placed, setPlaced] = useState(false);

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 12);

  const addToCart = (book) => {
    setCart(c => {
      const exists = c.find(i => i.id === book.id);
      if (exists) return c.map(i => i.id === book.id ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { ...book, qty: 1 }];
    });
  };
  const removeFromCart = (id) => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handlePlace = () => {
    if (details.name && details.email && details.phone && details.address) {
      // Save to localStorage
      const orders = JSON.parse(localStorage.getItem("bh_orders") || "[]");
      const newOrder = {
        id: "BH" + Date.now(),
        date: new Date().toLocaleDateString("en-IN"),
        items: cart,
        total,
        status: "Confirmed",
        address: `${details.address}, ${details.city} - ${details.pincode}`,
        payment: details.payment,
        customer: details.name,
      };
      localStorage.setItem("bh_orders", JSON.stringify([newOrder, ...orders]));
      setPlaced(true);
    }
  };

  if (placed) return (
    <div className="page">
      <div style={{ textAlign: "center", padding: "100px 24px" }}>
        <div style={{ fontSize: "4rem", marginBottom: 20 }}>✅</div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", marginBottom: 12 }}>Order Placed!</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 8 }}>Thank you, {details.name}! Your books are on their way.</p>
        <p style={{ color: "var(--text-muted)", marginBottom: 32, fontSize: "0.9rem" }}>You'll receive a confirmation at {details.email}</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => setActivePage("placed-orders")}>View My Orders</button>
          <button className="btn-secondary" onClick={() => { setCart([]); setStep(1); setPlaced(false); setDetails({ name:"",email:"",phone:"",address:"",city:"",pincode:"",payment:"cod" }); }}>Place Another Order</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-hero">
        <h1>🛒 Make an Order</h1>
        <p>Browse, select, and order your books in just a few steps</p>
      </div>
      <div className="container" style={{ padding: "40px 24px 80px" }}>
        {/* Steps */}
        <div className="order-steps">
          {["Select Books", "Your Details", "Confirm"].map((s, i) => (
            <div key={i} className={`order-step${step === i + 1 ? " active" : step > i + 1 ? " done" : ""}`}>
              <div className="order-step-num">{step > i + 1 ? "✓" : i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        {/* Step 1: Select Books */}
        {step === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
            <div>
              <div style={{ marginBottom: 20 }}>
                <input type="text" placeholder="🔍  Search books by title or author…" value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "2px solid rgba(62,39,35,0.12)", fontSize: "0.95rem" }} />
              </div>
              <div className="books-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}>
                {filtered.map(b => (
                  <div key={b.id} className="order-book-card" onClick={() => addToCart(b)}>
                    <img src={b.cover} alt={b.title} />
                    <div className="order-book-title">{b.title}</div>
                    <div className="order-book-author">{b.author}</div>
                    <div className="order-book-price">₹{(b.price * 83).toFixed(0)}</div>
                    <div className="order-book-add">+ Add</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Cart */}
            <div className="order-cart">
              <h3 style={{ fontFamily: "var(--font-serif)", marginBottom: 16 }}>🛒 Cart {cart.length > 0 && `(${cart.length})`}</h3>
              {cart.length === 0 ? (
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Click any book to add it to your cart</p>
              ) : (
                <>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <img src={item.cover} alt={item.title} className="cart-item-img" />
                        <div style={{ flex: 1 }}>
                          <div className="cart-item-title">{item.title}</div>
                          <div className="cart-item-price">₹{(item.price * 83 * item.qty).toFixed(0)}</div>
                          <div className="cart-qty">
                            <button onClick={() => updateQty(item.id, -1)}>−</button>
                            <span>{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)}>+</button>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="cart-remove">✕</button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total">Total: ₹{(total * 83).toFixed(0)}</div>
                  <button className="btn-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => setStep(2)}>
                    Continue →
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <div className="gold-line" />
            <h2 className="section-title" style={{ marginBottom: 24 }}>Delivery Details</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" placeholder="Rahul Sharma" value={details.name} onChange={e => setDetails(d => ({ ...d, name: e.target.value }))} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" value={details.phone} onChange={e => setDetails(d => ({ ...d, phone: e.target.value }))} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" placeholder="rahul@email.com" value={details.email} onChange={e => setDetails(d => ({ ...d, email: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label className="form-label">Delivery Address</label>
                <textarea placeholder="House No., Street, Landmark…" value={details.address} onChange={e => setDetails(d => ({ ...d, address: e.target.value }))} style={{ minHeight: 80 }} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input type="text" placeholder="Mumbai" value={details.city} onChange={e => setDetails(d => ({ ...d, city: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Pincode</label>
                  <input type="text" placeholder="400001" value={details.pincode} onChange={e => setDetails(d => ({ ...d, pincode: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 6 }}>
                  {[["cod", "💵 Cash on Delivery"], ["upi", "📱 UPI"], ["card", "💳 Card"]].map(([val, label]) => (
                    <label key={val} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: "0.9rem", padding: "8px 16px", borderRadius: 8, border: `2px solid ${details.payment === val ? "var(--gold)" : "rgba(62,39,35,0.12)"}`, background: details.payment === val ? "rgba(201,162,39,0.08)" : "transparent" }}>
                      <input type="radio" name="payment" value={val} checked={details.payment === val} onChange={() => setDetails(d => ({ ...d, payment: val }))} style={{ display: "none" }} />
                      {label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button className="btn-secondary" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" onClick={() => setStep(3)}
                style={{ flex: 1, opacity: (!details.name || !details.email || !details.phone || !details.address) ? 0.5 : 1 }}>
                Review Order →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <div className="gold-line" />
            <h2 className="section-title" style={{ marginBottom: 24 }}>Review Your Order</h2>
            <div className="order-summary-card">
              <h4 style={{ fontFamily: "var(--font-serif)", marginBottom: 14 }}>📚 Books Ordered</h4>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(62,39,35,0.06)", fontSize: "0.88rem" }}>
                  <span>{item.title} × {item.qty}</span>
                  <span style={{ fontWeight: 700 }}>₹{(item.price * 83 * item.qty).toFixed(0)}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 0", fontWeight: 700, fontSize: "1rem" }}>
                <span>Total</span><span style={{ color: "var(--brown-deep)" }}>₹{(total * 83).toFixed(0)}</span>
              </div>
            </div>
            <div className="order-summary-card" style={{ marginTop: 16 }}>
              <h4 style={{ fontFamily: "var(--font-serif)", marginBottom: 14 }}>📍 Delivery To</h4>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                {details.name}<br />{details.phone}<br />{details.address}, {details.city} - {details.pincode}
              </p>
              <p style={{ fontSize: "0.85rem", marginTop: 10 }}><strong>Payment:</strong> {details.payment === "cod" ? "Cash on Delivery" : details.payment === "upi" ? "UPI" : "Card"}</p>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button className="btn-secondary" onClick={() => setStep(2)}>← Edit</button>
              <button className="btn-primary" style={{ flex: 1 }} onClick={handlePlace}>✅ Place Order</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Placed Orders Page
══════════════════════════════════ */
export function PlacedOrdersPage({ setActivePage }) {
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("bh_orders") || "[]"));
  const [expanded, setExpanded] = useState(null);

  const cancelOrder = (id) => {
    const updated = orders.map(o => o.id === id ? { ...o, status: "Cancelled" } : o);
    setOrders(updated);
    localStorage.setItem("bh_orders", JSON.stringify(updated));
  };

  const statusColor = { Confirmed: "#2E7D32", Shipped: "#1565C0", Delivered: "#6A1B9A", Cancelled: "#C62828" };

  return (
    <div className="page">
      <div className="page-hero">
        <h1>📋 My Orders</h1>
        <p>{orders.length} order{orders.length !== 1 ? "s" : ""} placed with BookHaven</p>
      </div>
      <div className="container" style={{ padding: "48px 24px 80px" }}>
        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No orders yet</h3>
            <p>Once you place an order, it will show up here with full tracking details.</p>
            <button className="btn-primary" onClick={() => setActivePage("make-order")}>Place Your First Order</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {orders.map((order) => (
              <div key={order.id} className="placed-order-card">
                <div className="placed-order-header" onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                  <div>
                    <div className="placed-order-id">Order #{order.id}</div>
                    <div className="placed-order-date">{order.date} · {order.items.length} book{order.items.length !== 1 ? "s" : ""} · ₹{(order.total * 83).toFixed(0)}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="placed-order-status" style={{ background: statusColor[order.status] + "20", color: statusColor[order.status] }}>{order.status}</span>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", transition: "transform 0.2s", transform: expanded === order.id ? "rotate(180deg)" : "none" }}>▼</span>
                  </div>
                </div>
                {expanded === order.id && (
                  <div className="placed-order-body">
                    <div style={{ marginBottom: 16 }}>
                      {order.items.map(item => (
                        <div key={item.id} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: "1px solid rgba(62,39,35,0.06)", alignItems: "center" }}>
                          <img src={item.cover} alt={item.title} style={{ width: 40, height: 56, objectFit: "cover", borderRadius: 4 }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600, fontSize: "0.88rem" }}>{item.title}</div>
                            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>by {item.author} · qty {item.qty}</div>
                          </div>
                          <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>₹{(item.price * 83 * item.qty).toFixed(0)}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 12 }}>
                      📍 {order.address} · 💳 {order.payment === "cod" ? "Cash on Delivery" : order.payment === "upi" ? "UPI" : "Card"}
                    </div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      {order.status === "Confirmed" && (
                        <button className="btn-secondary" style={{ fontSize: "0.82rem", padding: "8px 16px" }}
                          onClick={() => cancelOrder(order.id)}>
                          Cancel Order
                        </button>
                      )}
                      {order.status === "Delivered" && (
                        <button className="btn-secondary" style={{ fontSize: "0.82rem", padding: "8px 16px" }}
                          onClick={() => setActivePage("returns")}>
                          Return Item
                        </button>
                      )}
                      <button className="btn-secondary" style={{ fontSize: "0.82rem", padding: "8px 16px" }}
                        onClick={() => setActivePage("contact")}>
                        Need Help?
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Bestsellers Page
══════════════════════════════════ */
export function BestsellersPage({ onViewBook, wishlist, onWishlist }) {
  const bestsellers = books.filter(b => b.bestseller);
  return (
    <div className="page">
      <div className="page-hero">
        <h1>⭐ Bestselling Books</h1>
        <p>The most beloved titles in our collection right now</p>
      </div>

      {/* Shelf-style scrollable row */}
      <section className="section" style={{ background:"var(--bg-warm)" }}>
        <div className="container">
          <div className="gold-line" />
          <h2 className="section-title" style={{ marginBottom:8 }}>Top Picks This Week</h2>
          <p className="section-subtitle">Scroll to explore our hottest titles</p>
          <div className="shelf-scroll stagger" style={{ paddingBottom:20 }}>
            {bestsellers.map(b => (
              <BookCard
                key={b.id}
                book={b}
                onView={onViewBook}
                onWishlist={onWishlist}
                inWishlist={wishlist.some(w => w.id === b.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Bestsellers Grid */}
      <section className="section">
        <div className="container">
          <div className="gold-line" />
          <h2 className="section-title" style={{ marginBottom:8 }}>All Bestsellers</h2>
          <p className="section-subtitle">{bestsellers.length} titles readers can't stop talking about</p>
          <div className="books-grid stagger">
            {bestsellers.map(b => (
              <BookCard
                key={b.id}
                book={b}
                onView={onViewBook}
                onWishlist={onWishlist}
                inWishlist={wishlist.some(w => w.id === b.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ══════════════════════════════════
   Authors Page
══════════════════════════════════ */
export function AuthorsPage({ onViewBook, wishlist, onWishlist }) {
  const authorBookMap = authors.map(a => ({
    ...a,
    books: books.filter(b => b.authorId === a.id),
  }));

  return (
    <div className="page">
      <div className="page-hero">
        <h1>✍️ Our Authors</h1>
        <p>Get to know the brilliant minds behind your favorite books</p>
      </div>

      <div className="container">
        <div className="authors-grid">
          {authorBookMap.map(a => (
            <div key={a.id} className="author-card">
              <img
                className="author-card-photo"
                src={a.photo}
                alt={a.name}
                onError={e => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div style={{
                display:"none",
                width:100, height:100,
                borderRadius:"50%",
                background:"linear-gradient(135deg, var(--brown-deep), var(--gold))",
                alignItems:"center", justifyContent:"center",
                color:"white", fontWeight:700, fontSize:"2rem",
                border:"4px solid var(--gold)",
                margin:"0 auto 16px",
              }}>
                {a.name.charAt(0)}
              </div>
              <div className="author-card-name">{a.name}</div>
              <div className="author-card-genre">{a.genre}</div>
              <p className="author-card-bio">{a.bio}</p>
              <div className="author-card-count">{a.books.length} book{a.books.length !== 1 ? "s" : ""} in store</div>
              {a.books.length > 0 && (
                <div style={{ marginTop:16, display:"flex", gap:8, justifyContent:"center" }}>
                  {a.books.slice(0,3).map(b => (
                    <img
                      key={b.id}
                      src={b.cover}
                      alt={b.title}
                      onClick={() => onViewBook(b)}
                      style={{
                        width:48, height:68,
                        objectFit:"cover",
                        borderRadius:4,
                        cursor:"pointer",
                        boxShadow:"var(--shadow-sm)",
                        transition:"transform 0.2s",
                      }}
                      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08)"}
                      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* All books by first author */}
        {authorBookMap[0].books.length > 0 && (
          <section className="section" style={{ paddingBottom:80 }}>
            <div className="gold-line" />
            <h2 className="section-title" style={{ marginBottom:8 }}>Books by {authorBookMap[0].name}</h2>
            <p className="section-subtitle">Explore the collection</p>
            <div className="books-grid stagger">
              {authorBookMap[0].books.map(b => (
                <BookCard
                  key={b.id}
                  book={b}
                  onView={onViewBook}
                  onWishlist={onWishlist}
                  inWishlist={wishlist.some(w => w.id === b.id)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Wishlist Page
══════════════════════════════════ */
export function WishlistPage({ wishlist, onViewBook, onWishlist, setActivePage }) {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>❤️ My Reading List</h1>
        <p>{wishlist.length} book{wishlist.length !== 1 ? "s" : ""} saved to your wishlist</p>
      </div>

      <div className="container">
        {wishlist.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📚</div>
            <h3>Your wishlist is empty</h3>
            <p>
              Start browsing our collection and save books you love. They'll appear right here waiting for you.
            </p>
            <button className="btn-primary" onClick={() => setActivePage("browse")}>
              Browse Books
            </button>
          </div>
        ) : (
          <div className="wishlist-grid" style={{ paddingTop:48, paddingBottom:80 }}>
            {wishlist.map(b => (
              <div key={b.id} style={{ position:"relative" }}>
                <button
                  className="wishlist-remove-btn"
                  onClick={() => onWishlist(b)}
                  title="Remove from wishlist"
                >
                  ✕
                </button>
                <BookCard
                  book={b}
                  onView={onViewBook}
                  onWishlist={onWishlist}
                  inWishlist={true}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   Contact Page
══════════════════════════════════ */
export function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <div className="page">
      <div className="page-hero">
        <h1>📞 Get in Touch</h1>
        <p>We'd love to hear from you — questions, suggestions, or just a hello!</p>
      </div>

      <div className="container">
        <div className="contact-layout">
          {/* Info */}
          <div className="contact-info-block">
            <div>
              <div className="gold-line" />
              <h2 className="contact-info-title">Come Visit Us</h2>
              <p className="contact-info-text">
                Whether you have a question about our collection, need a personalized recommendation, or simply want to chat about books — we're here for you.
              </p>
            </div>

            {[
              { icon:"📍", label:"Address", value:"42 Bookshelf Lane\nMumbai, India 400001" },
              { icon:"📧", label:"Email",   value:"hello@bookhaven.in" },
              { icon:"📞", label:"Phone",   value:"+91 98765 43210" },
              { icon:"🕐", label:"Hours",   value:"Mon–Sat: 9am – 8pm\nSunday: 10am – 6pm" },
            ].map(item => (
              <div key={item.label} className="contact-detail-item">
                <div className="contact-detail-icon">{item.icon}</div>
                <div>
                  <div className="contact-detail-label">{item.label}</div>
                  <div className="contact-detail-value" style={{ whiteSpace:"pre-line" }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}

            <div>
              <div className="contact-detail-label" style={{ marginBottom:12 }}>Follow Us</div>
              <div className="contact-socials">
                {[
                  { icon:"𝕏", label:"Twitter" },
                  { icon:"📘", label:"Facebook" },
                  { icon:"📸", label:"Instagram" },
                  { icon:"▶️", label:"YouTube" },
                ].map(s => (
                  <button key={s.label} className="social-btn" title={s.label}>
                    {s.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card">
            <h3 className="contact-form-title">Send Us a Message</h3>
            {sent ? (
              <div className="form-success">
                🎉 Message sent! We'll get back to you within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input name="name" type="text" placeholder="Priya Sharma" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input name="email" type="email" placeholder="priya@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input name="subject" type="text" placeholder="Book recommendation, order inquiry…" value={form.subject} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea name="message" placeholder="Tell us anything…" value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-primary contact-submit-btn">
                  ✉️ Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
