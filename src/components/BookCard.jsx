export function StarRating({ rating, size = "sm" }) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className="stars" style={{ fontSize: size === "lg" ? "1.1rem" : "0.85rem" }}>
      {"★".repeat(full)}
      {half ? "½" : ""}
      {"☆".repeat(empty)}
    </span>
  );
}

export default function BookCard({ book, onView, onWishlist, inWishlist }) {
  const genreLabel = book.genre.charAt(0).toUpperCase() + book.genre.slice(1);
  return (
    <div className="book-card fade-in-up" onClick={() => onView(book)}>
      {/* Badges */}
      <div className="badge-wrap">
        {book.bestseller && <span className="badge badge-gold">★ Bestseller</span>}
        {book.newArrival  && <span className="badge badge-new">New</span>}
      </div>

      {/* Cover */}
      <div className="book-card-cover-wrap">
        <img
          className="book-card-cover"
          src={book.cover}
          alt={book.title}
          loading="lazy"
        />
        <div className="book-card-overlay">
          <button
            className="book-card-quick-btn"
            onClick={e => { e.stopPropagation(); onView(book); }}
          >
            View Details →
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="book-card-body">
        <div className="book-card-genre">{genreLabel}</div>
        <div className="book-card-title">{book.title}</div>
        <div className="book-card-author">by {book.author}</div>
        <div className="rating-wrap">
          <StarRating rating={book.rating} />
          <span className="rating-count">({book.reviews.toLocaleString()})</span>
        </div>
        <div className="book-card-footer">
          <span className="book-card-price">${book.price}</span>
          <button
            className={`book-card-wish-btn ${inWishlist ? "active" : ""}`}
            title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            onClick={e => { e.stopPropagation(); onWishlist(book); }}
          >
            {inWishlist ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
}
