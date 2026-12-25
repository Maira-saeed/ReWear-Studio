
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Wishlist() {
  const [savedItems, setSavedItems] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("rewear-wishlist")
      ) || [];

      setSavedItems(saved);
    } catch {
      setSavedItems([]);
    }
  }, []);

  const removeItem = (id) => {
    const updatedItems = savedItems.filter(
      (item) => item.id !== id
    );

    setSavedItems(updatedItems);

    localStorage.setItem(
      "rewear-wishlist",
      JSON.stringify(updatedItems)
    );
  };

  return (
    <div className="website">
      <header className="navbar">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/wishlist">Wishlist</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login">Log in</Link>
          <Link to="/upload-item" className="sell-button">
            List an item ↗
          </Link>
        </div>
      </header>

      <main className="wishlist-page">
        <p className="eyebrow">YOUR PERSONAL COLLECTION</p>

        <h1>Your <em>Wishlist.</em></h1>

        <p className="wishlist-subtitle">
          Your favourite pieces, all in one place.
        </p>

        {savedItems.length === 0 ? (
          <div className="wishlist-empty">
            <h2>Your wishlist is empty.</h2>

            <p>Save your favourite pieces while exploring.</p>

            <Link to="/explore" className="primary-button">
              Explore Collection →
            </Link>
          </div>
        ) : (
          <div className="wishlist-list">
            {savedItems.map((item) => (
              <article className="wishlist-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="wishlist-item-image"
                />

                <div className="wishlist-item-details">
                  <h3>{item.name}</h3>

                  <strong>
                    Rs. {Number(item.price).toLocaleString("en-PK")}
                  </strong>
                </div>

                <div className="wishlist-item-actions">
                  <Link
                    to={`/product/${item.id}`}
                    className="wishlist-view-btn"
                  >
                    VIEW DETAILS →
                  </Link>

                  <button
                    type="button"
                    className="wishlist-remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="wishlist-explore-more">
          <Link to="/explore" className="primary-button">
            Explore More Items →
          </Link>
        </div>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>
        <p>Fashion finds a second life here.</p>
      </footer>
    </div>
  );
}

export default Wishlist;
