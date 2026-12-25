
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { items } from "../data/products";
import "../App.css";

function ProductDetails() {
  const { id } = useParams();

  const item = items.find(
    (product) => product.id === Number(id)
  );

  if (!item) {
    return (
      <div className="website">
        <Navbar />
        <main className="product-not-found">
          <h1>Product not found</h1>
          <p>This piece may no longer be available.</p>
          <Link to="/explore" className="primary-button">
            Back to Explore
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="website">
      <Navbar />

      <main className="product-details-page">
        <p className="eyebrow">THE REWEAR COLLECTION</p>

        <Link to="/explore" className="product-back-link">
          ← Back to Explore
        </Link>

        <div className="product-details-layout">

          <div className="product-details-image">
            <img src={item.image} alt={item.name} />
            <span className="product-tag">PRE-LOVED</span>
          </div>

          <div className="product-details-info">
            <p className="product-category">
              {item.category}
            </p>

            <h1>{item.name}</h1>

            <h2>
              Rs. {item.price.toLocaleString("en-PK")}
            </h2>

            <p className="product-description">
              {item.description}
            </p>

            <div className="product-detail-meta">
              <div>
                <span>Size</span>
                <strong>{item.size}</strong>
              </div>

              <div>
                <span>Condition</span>
                <strong>{item.condition}</strong>
              </div>

              <div>
                <span>Listing type</span>
                <strong>Pre-loved</strong>
              </div>
            </div>

            <div className="product-seller">
              <span>Seller</span>
              <strong>ReWear Community</strong>
              <p>Sample seller information for this demo listing.</p>
            </div>

            <div className="product-detail-actions">
              <Link
                to={`/checkout/${item.id}`}
                className="primary-button"
              >
                Buy Now →
              </Link>

              <Link
                to="/wishlist"
                className="secondary-button"
              >
                View Wishlist
              </Link>
            </div>

            <p className="product-note">
              Every pre-loved piece deserves another story.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}

export default ProductDetails;
