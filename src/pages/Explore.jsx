
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

const items = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    category: "Jackets",
    price: 1850,
    size: "M",
    condition: "9/10",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=700",
  },
  {
    id: 2,
    name: "Everyday White Shirt",
    category: "Shirts",
    price: 950,
    size: "S",
    condition: "9/10",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700",
  },
  {
    id: 3,
    name: "Canvas Everyday Tote",
    category: "Accessories",
    price: 1200,
    size: "One Size",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=700",
  },
  {
    id: 4,
    name: "Vintage Straight Jeans",
    category: "Denim",
    price: 1500,
    size: "M",
    condition: "8/10",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700",
  },
  {
    id: 5,
    name: "Classic White Graphic Tee",
    category: "Shirts",
    price: 1350,
    size: "M",
    condition: "9/10",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
  },
  {
    id: 6,
    name: "Casual Denim Layer",
    category: "Jackets",
    price: 1950,
    size: "L",
    condition: "8/10",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
  },
  {
    id: 7,
    name: "Classic Blue Jeans",
    category: "Denim",
    price: 1450,
    size: "S",
    condition: "9/10",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700",
  },
  {
    id: 8,
    name: "Minimal Shoulder Bag",
    category: "Accessories",
    price: 1100,
    size: "One Size",
    condition: "Very Good",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800",
  },
];

const categories = ["All", "Jackets", "Shirts", "Denim", "Accessories"];

function Explore() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rewear-wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("rewear-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (item) => {
    setWishlist((current) =>
      current.some((saved) => saved.id === item.id)
        ? current.filter((saved) => saved.id !== item.id)
        : [...current, item]
    );
  };

  let filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sortOrder === "low") {
    filteredItems.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "high") {
    filteredItems.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="website">
      <Navbar />

      <section className="explore-intro">
        <p className="eyebrow">THE REWEAR COLLECTION</p>

        <h1 className="explore-main-title">
          Find something worth wearing again.
        </h1>

        <p className="explore-subtitle">
          Discover pre-loved pieces looking for a new home.
        </p>
      </section>

      <section className="explore-content">
        <div className="explore-heading">
          <div>
            <h2>Explore pieces</h2>
            <p>Thoughtfully reused, ready for another story.</p>
          </div>

          <span>{filteredItems.length} pieces</span>
        </div>

        <div className="explore-tools">
          <input
            type="text"
            className="explore-search"
            placeholder="Search clothes, denim, bags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="explore-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Sort by</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-pill ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredItems.length > 0 ? (
          <div className="explore-grid">
            {filteredItems.map((item) => {
              const isSaved = wishlist.some(
                (saved) => saved.id === item.id
              );

              return (
                <div className="explore-card" key={item.id}>
                  <div className="explore-card-image">
                    <img src={item.image} alt={item.name} />

                    <span className="product-tag">PRE-LOVED</span>

                    <button
                      type="button"
                      className={`wishlist-heart ${
                        isSaved ? "saved" : ""
                      }`}
                      aria-label={
                        isSaved
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      title={
                        isSaved
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      onClick={() => toggleWishlist(item)}
                    >
                      {isSaved ? "♥" : "♡"}
                    </button>

                    <div className="image-hover-overlay">
                      <Link
                        to={`/product/${item.id}`}
                        className="quick-view-btn"
                      >
                        VIEW DETAILS
                      </Link>
                    </div>
                  </div>

                  <div className="explore-card-info">
                    <h3>{item.name}</h3>

                    <p className="product-description">
                      {item.category} <span>•</span> Size {item.size}{" "}
                      <span>•</span> {item.condition}
                    </p>

                    <strong>
                      Rs. {item.price.toLocaleString("en-PK")}
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="no-products">
            No pieces found. Try another search or category.
          </p>
        )}
      </section>

      <footer className="explore-footer">
        <p>ReWear Studio — Give every piece another story.</p>
      </footer>
    </div>
  );
}

export default Explore;
