import { useState, useEffect, useRef } from "react";
import { books } from "../data/books";
import "../styles/Navbar.css";

const navLinks = [
  { href: "home", label: "Home" },
  { href: "browse", label: "Browse" },
  { href: "bestsellers", label: "Bestsellers" },
  { href: "authors", label: "Authors" },
  { href: "contact", label: "Contact" },
];

const HELP_LINKS = [
  { icon: "❓", label: "FAQ",            sub: "Common questions answered",   page: "faq" },
  { icon: "📦", label: "Shipping Info",  sub: "Delivery times & costs",      page: "shipping" },
  { icon: "↩️", label: "Returns",        sub: "30-day hassle-free returns",  page: "returns" },
  { icon: "📞", label: "Contact Us",     sub: "Talk to our team",            page: "contact" },
  { icon: "🎁", label: "Gift Cards",     sub: "Give the gift of reading",    page: "gift-cards" },
  { icon: "📘", label: "BookHaven Club", sub: "Loyalty programme & perks",   page: "club" },
  { icon: "🛒", label: "Make Order",     sub: "Browse & place a new order",  page: "make-order" },
  { icon: "📋", label: "Placed Orders",  sub: "Track & manage your orders",  page: "placed-orders" },
];

export default function Navbar({ activePage, setActivePage, wishlist, darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const helpRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close search on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close help on outside click
  useEffect(() => {
    const handler = (e) => {
      if (helpRef.current && !helpRef.current.contains(e.target)) setHelpOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  // Close mobile menu on page change
  useEffect(() => { setMenuOpen(false); }, [activePage]);

  const isHeroPage = activePage === "home" && !scrolled;

  const filteredBooks = searchQuery.trim().length >= 1
    ? books.filter(b =>
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 6)
    : [];

  return (
    <>
      <nav className={`navbar ${isHeroPage ? "navbar-transparent" : "navbar-scrolled"}`}>
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <button className="navbar-logo" onClick={() => setActivePage("home")} style={{border:"none",background:"transparent",cursor:"pointer"}}>
              <span className="logo-icon">📚</span>
              BookHaven
            </button>

            {/* Desktop Links */}
            <ul className="navbar-links">
              {navLinks.map(l => (
                <li key={l.href}>
                  <a
                    className={activePage === l.href ? "active" : ""}
                    onClick={() => setActivePage(l.href)}
                    style={{ cursor: "pointer" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}

              {/* Help dropdown */}
              <li ref={helpRef} style={{ position: "relative" }}>
                <a
                  className={`help-nav-link${helpOpen ? " active" : ""}`}
                  onClick={() => setHelpOpen(o => !o)}
                  style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}
                >
                  Help
                  <span style={{ fontSize: ".65rem", transition: "transform .25s", transform: helpOpen ? "rotate(180deg)" : "none" }}>▼</span>
                </a>
                {helpOpen && (
                  <div className="help-dropdown">
                    <div className="help-dropdown__header">
                      <span>How can we help?</span>
                      <button className="help-dropdown__close" onClick={() => setHelpOpen(false)}>✕</button>
                    </div>
                    <div className="help-dropdown__grid">
                      {HELP_LINKS.map(h => (
                        <button
                          key={h.label}
                          className="help-item"
                          onClick={() => { setActivePage(h.page); setHelpOpen(false); }}
                        >
                          <span className="help-item__icon">{h.icon}</span>
                          <span>
                            <strong className="help-item__label">{h.label}</strong>
                            <span className="help-item__sub">{h.sub}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="help-dropdown__footer">
                      <span>📧 hello@bookhaven.com</span>
                      <span>·</span>
                      <span>📞 +91 98765 43210</span>
                    </div>
                  </div>
                )}
              </li>
            </ul>

            {/* Actions */}
            <div className="navbar-actions">
              {/* Search */}
              <div className="search-wrapper" ref={searchRef}>
                <button
                  className="nav-icon-btn"
                  title="Search"
                  onClick={() => setSearchOpen(o => !o)}
                >
                  🔍
                </button>
                {searchOpen && (
                  <div className="search-dropdown">
                    <div className="search-input-wrap">
                      <span className="search-icon">🔍</span>
                      <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search books, authors, genres…"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery("")}
                          style={{background:"transparent",border:"none",color:"var(--text-muted)",cursor:"pointer",fontSize:"1rem"}}
                        >✕</button>
                      )}
                    </div>
                    {searchQuery.trim().length >= 1 && (
                      <div className="search-results">
                        {filteredBooks.length > 0 ? (
                          filteredBooks.map(b => (
                            <div
                              key={b.id}
                              className="search-result-item"
                              onClick={() => {
                                setActivePage("detail-" + b.id);
                                setSearchOpen(false);
                                setSearchQuery("");
                              }}
                            >
                              <img className="search-result-cover" src={b.cover} alt={b.title} />
                              <div className="search-result-info">
                                <h4>{b.title}</h4>
                                <p>by {b.author} · {b.genre}</p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="search-no-results">
                            No results for "{searchQuery}"
                          </div>
                        )}
                      </div>
                    )}
                    {searchQuery.trim().length === 0 && (
                      <div className="search-no-results">
                        Start typing to search…
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <button
                className="nav-icon-btn"
                title="Wishlist"
                onClick={() => setActivePage("wishlist")}
              >
                ❤️
                {wishlist.length > 0 && (
                  <span className="nav-badge">{wishlist.length}</span>
                )}
              </button>

              {/* Dark Mode */}
              <button
                className="nav-icon-btn"
                title={darkMode ? "Light mode" : "Dark mode"}
                onClick={() => setDarkMode(d => !d)}
              >
                {darkMode ? "☀️" : "🌙"}
              </button>

              {/* Hamburger */}
              <button
                className={`hamburger ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Menu"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(l => (
            <a
              key={l.href}
              className={activePage === l.href ? "active" : ""}
              onClick={() => setActivePage(l.href)}
              style={{ cursor: "pointer" }}
            >
              {l.label}
            </a>
          ))}
          <a onClick={() => setActivePage("wishlist")} style={{ cursor: "pointer" }}>
            ❤️ Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
          </a>
        </div>
      )}
    </>
  );
}
