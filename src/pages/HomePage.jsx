import { useState } from "react";
import BookCard from "../components/BookCard";
import { books, genres } from "../data/books";
import "../styles/Home.css";

const featuredBook = books.find(b => b.id === 3);
const bestsellers  = books.filter(b => b.bestseller);
const newArrivals  = books.filter(b => b.newArrival);

const mockReviews = [
  { text: "Project Hail Mary is a masterclass in science fiction storytelling.", author: "Priya M." },
  { text: "Fourth Wing kept me up all night — absolutely unputdownable!", author: "Sarah L." },
  { text: "Atomic Habits changed the way I approach every single day.", author: "Rohan K." },
];

export default function HomePage({ onViewBook, wishlist, onWishlist, setActivePage }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.includes("@")) { setSubscribed(true); setEmail(""); }
  };

  return (
    <div className="page">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-fallback-bg" />
        <div className="hero-fallback-pattern" />
        <div className="hero-overlay" />

        <div className="container" style={{ width: "100%", position: "relative", zIndex: 2 }}>
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span>✨</span>
              <span>Over 10,000 titles available</span>
            </div>
            <h1 className="hero-title">
              Discover Your<br />
              <em>Next Favorite</em><br />
              Book
            </h1>
            <p className="hero-subtitle">
              Explore a carefully curated collection of bestsellers, new arrivals, and hidden gems — handpicked for every kind of reader.
            </p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => setActivePage("browse")}>
                🔍 Browse Books
              </button>
              <button className="btn-secondary" onClick={() => setActivePage("bestsellers")}>
                ⭐ Bestsellers
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {[
              { n: "10K+", l: "Books" },
              { n: "500+", l: "Authors" },
              { n: "4.8★", l: "Avg Rating" },
            ].map(s => (
              <div key={s.l} className="hero-stat-card">
                <div className="hero-stat-number">{s.n}</div>
                <div className="hero-stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <span>↓</span>
        </div>
      </section>

      {/* ── Genre Strip ── */}
      <section className="genre-strip">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div className="gold-line" />
            <h2 className="section-title" style={{ color: "#FFFDF5" }}>Browse by Genre</h2>
          </div>
          <div className="genre-grid">
            {genres.map(g => (
              <div
                key={g.id}
                className="genre-card"
                onClick={() => setActivePage("browse")}
              >
                <span className="genre-icon">{g.icon}</span>
                <span className="genre-label">{g.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bestsellers Shelf ── */}
      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="gold-line" />
              <h2 className="section-title">Bestselling Books</h2>
              <p className="section-subtitle">The most loved titles right now</p>
            </div>
            <button className="see-all-btn" onClick={() => setActivePage("bestsellers")}>
              See All →
            </button>
          </div>
          <div className="shelf-scroll stagger">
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

      {/* ── Featured Book ── */}
      <section className="featured-section">
        <div className="container">
          <div className="featured-inner">
            <div>
              <div className="featured-tag">⚡ Editor's Pick</div>
              <h2 className="featured-title">{featuredBook.title}</h2>
              <p className="featured-author">by {featuredBook.author}</p>
              <p className="featured-synopsis">{featuredBook.synopsis}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button
                  className="btn-primary"
                  onClick={() => onViewBook(featuredBook)}
                >
                  Read More
                </button>
                <button
                  className="btn-secondary"
                  style={{ borderColor: "rgba(255,255,255,0.4)" }}
                  onClick={() => onWishlist(featuredBook)}
                >
                  {wishlist.some(w => w.id === featuredBook.id) ? "❤️ Saved" : "🤍 Wishlist"}
                </button>
              </div>
            </div>
            <div className="featured-book-cover-wrap">
              <div className="featured-cover-glow" />
              <img
                className="featured-book-cover"
                src={featuredBook.cover}
                alt={featuredBook.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="gold-line" />
              <h2 className="section-title">New Arrivals</h2>
              <p className="section-subtitle">Fresh titles just added to the collection</p>
            </div>
            <button className="see-all-btn" onClick={() => setActivePage("browse")}>
              View All →
            </button>
          </div>
          <div className="books-grid stagger">
            {newArrivals.map(b => (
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

      {/* ── Testimonials ── */}
      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="gold-line" style={{ margin: "0 auto 16px" }} />
            <h2 className="section-title">What Readers Say</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}>
            {mockReviews.map((r, i) => (
              <div key={i} style={{
                background: "var(--white)",
                borderRadius: "var(--radius-md)",
                padding: "28px 24px",
                boxShadow: "var(--shadow-sm)",
              }}>
                <div style={{ color: "var(--gold)", fontSize: "1.4rem", marginBottom: 14 }}>★★★★★</div>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "0.95rem", lineHeight: 1.75, color: "var(--text-muted)", marginBottom: 16 }}>
                  "{r.text}"
                </p>
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text)" }}>— {r.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-inner">
            <div className="gold-line" style={{ margin: "0 auto 16px" }} />
            <h2 className="newsletter-title">Stay in the Story</h2>
            <p className="newsletter-subtitle">
              Get weekly book recommendations, author spotlights, and exclusive deals delivered to your inbox.
            </p>
            {subscribed ? (
              <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1rem" }}>
                🎉 You're subscribed! Check your inbox soon.
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email…"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary" style={{ whiteSpace: "nowrap" }}>
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
