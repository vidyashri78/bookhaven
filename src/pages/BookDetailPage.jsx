import { StarRating } from "../components/BookCard";
import { authors, books } from "../data/books";
import "../styles/Pages.css";

const mockReviews = [
  { name: "Priya M.", rating: 5, date: "Oct 2024", text: "Absolutely captivating. I couldn't put it down for two days straight. The characters feel so real and the writing is breathtaking." },
  { name: "James T.", rating: 4, date: "Sep 2024", text: "A wonderful read. The pacing is perfect and the world-building is extraordinary. Highly recommended for any fan of the genre." },
  { name: "Sofia R.", rating: 5, date: "Aug 2024", text: "One of the best books I've read this year. Emotional, intelligent, and beautifully written. A true gem of modern literature." },
];

export default function BookDetailPage({ book, onWishlist, inWishlist, setActivePage }) {
  if (!book) return null;

  const author = authors.find(a => a.id === book.authorId);
  const related = books.filter(b => b.genre === book.genre && b.id !== book.id).slice(0, 4);
  const genreLabel = book.genre.charAt(0).toUpperCase() + book.genre.slice(1);

  return (
    <div className="page">
      {/* Breadcrumb */}
      <div style={{
        background: "var(--bg-warm)",
        padding: "12px 0",
        borderBottom: "1px solid rgba(62,39,35,0.08)",
      }}>
        <div className="container">
          <div style={{ display:"flex", gap:8, fontSize:"0.82rem", color:"var(--text-muted)", alignItems:"center" }}>
            <button onClick={() => setActivePage("home")} style={{ background:"none", border:"none", color:"var(--gold)", cursor:"pointer", fontSize:"0.82rem" }}>Home</button>
            <span>›</span>
            <button onClick={() => setActivePage("browse")} style={{ background:"none", border:"none", color:"var(--gold)", cursor:"pointer", fontSize:"0.82rem" }}>Browse</button>
            <span>›</span>
            <span style={{ color:"var(--text)" }}>{book.title}</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="detail-layout">
          {/* Cover + Actions */}
          <div className="detail-cover-wrap">
            <img className="detail-cover" src={book.cover} alt={book.title} />
            <div className="detail-cover-actions">
              <button className="btn-primary" style={{ width:"100%", justifyContent:"center", padding:14, fontSize:"1rem" }}>
                🛒 Add to Cart — ${book.price}
              </button>
              <button
                className="btn-ghost"
                style={{ width:"100%", justifyContent:"center" }}
                onClick={() => onWishlist(book)}
              >
                {inWishlist ? "❤️ In Wishlist" : "🤍 Add to Wishlist"}
              </button>
            </div>
            <div className="detail-meta-tags" style={{ marginTop:20 }}>
              {book.tags.map(t => (
                <span key={t} className="meta-tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-genre-label">{genreLabel}</div>
            <h1 className="detail-title">{book.title}</h1>
            <div className="detail-author">
              by <span onClick={() => setActivePage("authors")}>{book.author}</span>
            </div>

            <div className="detail-rating-row">
              <span className="detail-rating-score">{book.rating}</span>
              <StarRating rating={book.rating} size="lg" />
              <span style={{ fontSize:"0.88rem", color:"var(--text-muted)" }}>
                {book.reviews.toLocaleString()} reviews
              </span>
            </div>

            <div className="detail-price-row">
              <span className="detail-price">${book.price}</span>
              <div style={{ display:"flex", gap:8 }}>
                {book.format.map(f => (
                  <span key={f} className="badge badge-gold">
                    {f === "print" ? "📖 Print" : "📱 eBook"}
                  </span>
                ))}
              </div>
              {book.bestseller && <span className="badge" style={{ background:"var(--brown-deep)", color:"var(--cream)" }}>★ Bestseller</span>}
            </div>

            {/* Meta grid */}
            <div className="detail-book-meta">
              <div className="detail-meta-item">
                <div className="meta-label">Pages</div>
                <div className="meta-value">{book.pages}</div>
              </div>
              <div className="detail-meta-item">
                <div className="meta-label">Published</div>
                <div className="meta-value">{book.published}</div>
              </div>
              <div className="detail-meta-item">
                <div className="meta-label">Language</div>
                <div className="meta-value">{book.language}</div>
              </div>
            </div>

            {/* Synopsis */}
            <h3 className="detail-synopsis-title">Synopsis</h3>
            <p className="detail-synopsis">{book.synopsis}</p>

            {/* Author */}
            {author && (
              <>
                <h3 className="detail-section-title">About the Author</h3>
                <div className="author-mini-card">
                  <img
                    className="author-mini-photo"
                    src={author.photo}
                    alt={author.name}
                    onError={e => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div style={{
                    display:"none",
                    width:80, height:80,
                    borderRadius:"50%",
                    background:"linear-gradient(135deg, var(--brown-deep), var(--gold))",
                    alignItems:"center", justifyContent:"center",
                    color:"white", fontWeight:700, fontSize:"1.4rem",
                    border:"3px solid var(--gold)", flexShrink:0,
                  }}>
                    {author.name.charAt(0)}
                  </div>
                  <div>
                    <div className="author-mini-name">{author.name}</div>
                    <div className="author-mini-genre">{author.genre}</div>
                    <p className="author-mini-bio">{author.bio}</p>
                  </div>
                </div>
              </>
            )}

            {/* Reviews */}
            <h3 className="detail-section-title">Reader Reviews</h3>
            <div className="reviews-grid">
              {mockReviews.map((r, i) => (
                <div key={i} className="review-card">
                  <div className="review-header">
                    <div className="review-avatar">{r.name.charAt(0)}</div>
                    <div>
                      <div className="review-name">{r.name}</div>
                      <div className="review-date">{r.date}</div>
                    </div>
                    <div style={{ marginLeft:"auto", color:"var(--gold)", fontSize:"0.9rem" }}>
                      {"★".repeat(r.rating)}
                    </div>
                  </div>
                  <p className="review-text">{r.text}</p>
                </div>
              ))}
            </div>

            {/* Related Books */}
            {related.length > 0 && (
              <>
                <h3 className="detail-section-title" style={{ marginTop:40 }}>You May Also Like</h3>
                <div style={{
                  display:"grid",
                  gridTemplateColumns:"repeat(auto-fill, minmax(130px, 1fr))",
                  gap:16,
                }}>
                  {related.map(b => (
                    <div
                      key={b.id}
                      style={{ cursor:"pointer" }}
                      onClick={() => setActivePage("detail-" + b.id)}
                    >
                      <img
                        src={b.cover}
                        alt={b.title}
                        style={{
                          width:"100%",
                          aspectRatio:"2/3",
                          objectFit:"cover",
                          borderRadius:"var(--radius-sm)",
                          boxShadow:"var(--shadow-sm)",
                          transition:"transform 0.3s",
                        }}
                        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.04)"}
                        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
                      />
                      <div style={{ fontSize:"0.82rem", fontWeight:600, marginTop:8, color:"var(--text)" }}>{b.title}</div>
                      <div style={{ fontSize:"0.75rem", color:"var(--text-muted)" }}>{b.author}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
