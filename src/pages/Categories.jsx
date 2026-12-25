
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

const categories = [
  {
    name: "Dresses",
    description: "Explore pre-loved dresses for every occasion.",
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=700"
  },
  {
    name: "Tops & Shirts",
    description: "Find timeless shirts and everyday tops.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
  },
  {
    name: "Jeans & Denim",
    description: "Give denim another chance.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
  },
  {
    name: "Jackets",
    description: "Discover jackets with a story.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"
  }
];

function Categories() {
  return (
    <div className="website">
      <Navbar />

      <main className="categories-main">
        <p className="eyebrow">FIND YOUR STYLE</p>
        <h1>Explore by <em>Category.</em></h1>

        <p className="categories-subtitle">
          Discover something special in every collection.
        </p>

        <div className="categories-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.name}>
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <Link to="/explore" className="view-link">
                  Explore collection →
                </Link>
              </div>
            </article>
          ))}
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

export default Categories;
