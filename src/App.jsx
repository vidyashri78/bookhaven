import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import BrowsePage from "./pages/BrowsePage";
import BookDetailPage from "./pages/BookDetailPage";
import {
  BestsellersPage,
  AuthorsPage,
  WishlistPage,
  ContactPage,
  FAQPage,
  ShippingPage,
  ReturnsPage,
  GiftCardsPage,
  ClubPage,
  MakeOrderPage,
  PlacedOrdersPage,
} from "./pages/OtherPages";
import { books } from "./data/books";
import "./styles/App.css";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [wishlist, setWishlist] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Apply dark mode to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePage]);

  const handleWishlist = (book) => {
    setWishlist(prev =>
      prev.some(b => b.id === book.id)
        ? prev.filter(b => b.id !== book.id)
        : [...prev, book]
    );
  };

  const handleViewBook = (book) => {
    setSelectedBook(book);
    setActivePage("detail-" + book.id);
  };

  // Resolve book from URL-style page id
  const resolveBook = () => {
    if (activePage.startsWith("detail-")) {
      const id = parseInt(activePage.split("-")[1]);
      return selectedBook?.id === id
        ? selectedBook
        : books.find(b => b.id === id) || selectedBook;
    }
    return null;
  };

  const renderPage = () => {
    const sharedProps = {
      onViewBook: handleViewBook,
      wishlist,
      onWishlist: handleWishlist,
      setActivePage,
    };

    if (activePage === "home")          return <HomePage {...sharedProps} />;
    if (activePage === "browse")        return <BrowsePage {...sharedProps} />;
    if (activePage === "bestsellers")   return <BestsellersPage {...sharedProps} />;
    if (activePage === "authors")       return <AuthorsPage {...sharedProps} />;
    if (activePage === "wishlist")      return <WishlistPage wishlist={wishlist} onViewBook={handleViewBook} onWishlist={handleWishlist} setActivePage={setActivePage} />;
    if (activePage === "contact")       return <ContactPage />;
    if (activePage === "faq")           return <FAQPage setActivePage={setActivePage} />;
    if (activePage === "shipping")      return <ShippingPage />;
    if (activePage === "returns")       return <ReturnsPage setActivePage={setActivePage} />;
    if (activePage === "gift-cards")    return <GiftCardsPage />;
    if (activePage === "club")          return <ClubPage setActivePage={setActivePage} />;
    if (activePage === "make-order")    return <MakeOrderPage setActivePage={setActivePage} />;
    if (activePage === "placed-orders") return <PlacedOrdersPage setActivePage={setActivePage} />;
    if (activePage.startsWith("detail-")) {
      const book = resolveBook();
      return (
        <BookDetailPage
          book={book}
          onWishlist={handleWishlist}
          inWishlist={wishlist.some(b => b.id === book?.id)}
          setActivePage={setActivePage}
        />
      );
    }
    return <HomePage {...sharedProps} />;
  };

  return (
    <div id="app-root">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        wishlist={wishlist}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main>{renderPage()}</main>

      {activePage !== "home" && (
        <Footer setActivePage={setActivePage} />
      )}

      {activePage === "home" && (
        <Footer setActivePage={setActivePage} />
      )}
    </div>
  );
}
