import { useState, useMemo } from "react";
import BookCard from "../components/BookCard";
import { books, genres } from "../data/books";
import "../styles/Pages.css";

export default function BrowsePage({ onViewBook, wishlist, onWishlist }) {
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedFormats, setSelectedFormats] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(true);

  const toggleGenre = (id) =>
    setSelectedGenres(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );

  const toggleFormat = (f) =>
    setSelectedFormats(prev =>
      prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
    );

  const filtered = useMemo(() => {
    let list = [...books];
    if (selectedGenres.length) list = list.filter(b => selectedGenres.includes(b.genre));
    if (selectedFormats.length) list = list.filter(b => selectedFormats.some(f => b.format.includes(f)));
    list = list.filter(b => b.price <= maxPrice);
    switch (sortBy) {
      case "price-asc":  return list.sort((a,b) => a.price - b.price);
      case "price-desc": return list.sort((a,b) => b.price - a.price);
      case "rating":     return list.sort((a,b) => b.rating - a.rating);
      case "title":      return list.sort((a,b) => a.title.localeCompare(b.title));
      default:           return list;
    }
  }, [selectedGenres, selectedFormats, maxPrice, sortBy]);

  const clearFilters = () => {
    setSelectedGenres([]);
    setSelectedFormats([]);
    setMaxPrice(20);
    setSortBy("default");
  };

  const genreCount = (id) => books.filter(b => b.genre === id).length;

  return (
    <div className="page">
      <div className="page-hero">
        <h1>Browse Our Collection</h1>
        <p>Discover your next great read from {books.length} curated titles</p>
      </div>

      <div className="container">
        <div className="browse-layout">
          {/* Sidebar */}
          <aside className="sidebar">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <h3 style={{ fontFamily:"var(--font-serif)", fontSize:"1.1rem", fontWeight:700 }}>
                Filters
              </h3>
              <button onClick={clearFilters} style={{
                background:"transparent", border:"none",
                color:"var(--gold)", fontSize:"0.8rem",
                fontWeight:700, cursor:"pointer",
              }}>Clear All</button>
            </div>

            {/* Genre */}
            <div className="sidebar-section">
              <div className="sidebar-title">Genre</div>
              {genres.map(g => (
                <div key={g.id} className="filter-option">
                  <input
                    type="checkbox"
                    id={`genre-${g.id}`}
                    checked={selectedGenres.includes(g.id)}
                    onChange={() => toggleGenre(g.id)}
                  />
                  <label htmlFor={`genre-${g.id}`}>
                    {g.icon} {g.label}
                  </label>
                  <span className="filter-count">{genreCount(g.id)}</span>
                </div>
              ))}
            </div>

            {/* Format */}
            <div className="sidebar-section">
              <div className="sidebar-title">Format</div>
              {["print", "ebook"].map(f => (
                <div key={f} className="filter-option">
                  <input
                    type="checkbox"
                    id={`fmt-${f}`}
                    checked={selectedFormats.includes(f)}
                    onChange={() => toggleFormat(f)}
                  />
                  <label htmlFor={`fmt-${f}`}>
                    {f === "print" ? "📖 Print" : "📱 eBook"}
                  </label>
                </div>
              ))}
            </div>

            {/* Price Range */}
            <div className="sidebar-section">
              <div className="sidebar-title">Max Price</div>
              <div className="price-range-wrap">
                <div className="price-labels">
                  <span>$0</span>
                  <span>${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={0.5}
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--gold) 0%, var(--gold) ${((maxPrice-5)/20)*100}%, rgba(62,39,35,0.15) ${((maxPrice-5)/20)*100}%)`,
                  }}
                />
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="browse-main">
            <div className="browse-toolbar">
              <div className="browse-result-count">
                Showing <strong>{filtered.length}</strong> of {books.length} books
              </div>
              <div className="browse-sort">
                <label>Sort by:</label>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                  <option value="default">Default</option>
                  <option value="rating">Top Rated</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="title">Title A–Z</option>
                </select>
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="books-grid stagger">
                {filtered.map(b => (
                  <BookCard
                    key={b.id}
                    book={b}
                    onView={onViewBook}
                    onWishlist={onWishlist}
                    inWishlist={wishlist.some(w => w.id === b.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <h3>No books found</h3>
                <p>Try adjusting your filters to find what you're looking for.</p>
                <button className="btn-primary" onClick={clearFilters}>
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
