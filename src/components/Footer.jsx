export default function Footer({ setActivePage }) {
  return (
    <footer style={{
      background: "var(--brown-deep)",
      color: "rgba(255,248,225,0.7)",
      padding: "60px 0 28px",
      marginTop: 0,
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "40px",
          marginBottom: "48px",
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#FFFDF5",
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}>
              📚 BookHaven
            </div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.7, maxWidth: 280 }}>
              Your cozy corner for discovering extraordinary stories. Curated collections for every reader.
            </p>
            <div style={{ display:"flex", gap:10, marginTop:20 }}>
              {["𝕏", "📘", "📸", "▶️"].map((icon, i) => (
                <button key={i} style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: "rgba(255,248,225,0.1)",
                  border: "1px solid rgba(255,248,225,0.15)",
                  color: "rgba(255,248,225,0.7)",
                  cursor:"pointer",
                  fontSize:"0.9rem",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  transition:"all 0.2s",
                }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(201,162,39,0.25)"}
                  onMouseLeave={e=>e.currentTarget.style.background="rgba(255,248,225,0.1)"}
                >{icon}</button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Explore", links: ["Home", "Browse Books", "Bestsellers", "New Arrivals", "Authors"] },
            { title: "Account", links: ["My Wishlist", "Reading List", "Reviews", "Settings"] },
            { title: "Help", links: ["FAQ", "Shipping", "Returns", "Contact Us", "Privacy Policy"] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{
                fontFamily:"var(--font-serif)",
                fontSize:"1rem",
                color:"#FFFDF5",
                marginBottom:16,
                fontWeight:600,
              }}>{col.title}</h4>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:8 }}>
                {col.links.map(l => (
                  <li key={l}>
                    <button
                      onClick={() => {
                        const map = {
                          "Home": "home",
                          "Browse Books": "browse",
                          "Bestsellers": "bestsellers",
                          "My Wishlist": "wishlist",
                          "Authors": "authors",
                          "Contact Us": "contact",
                        };
                        if (map[l]) setActivePage(map[l]);
                      }}
                      style={{
                        background:"transparent",border:"none",
                        color:"rgba(255,248,225,0.65)",
                        fontSize:"0.88rem",cursor:"pointer",
                        padding:0,transition:"color 0.2s",
                      }}
                      onMouseEnter={e=>e.currentTarget.style.color="var(--gold)"}
                      onMouseLeave={e=>e.currentTarget.style.color="rgba(255,248,225,0.65)"}
                    >{l}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: "1px solid rgba(255,248,225,0.1)",
          paddingTop: 24,
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center",
          flexWrap:"wrap",
          gap:12,
          fontSize:"0.82rem",
        }}>
          <span>© 2024 BookHaven. All rights reserved.</span>
          <span style={{color:"rgba(255,248,225,0.4)"}}>
            Made with ❤️ for book lovers everywhere
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer > div > div:first-child > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
