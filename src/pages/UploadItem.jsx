import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import DemoModal from "../components/DemoModal";
import "../App.css";

function UploadItem() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/explore");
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
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login">Log in</Link>
          <Link to="/signup" className="sell-button">Sign up ↗</Link>
        </div>
      </header>

      <main className="auth-section">
        <div className="auth-card">
          <p className="eyebrow">GIVE YOUR CLOTHES A SECOND LIFE</p>

          <h1>List an <em>item.</em></h1>

          <p className="auth-description">
            Share clothing you no longer use with the ReWear community.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Item Name</label>
            <input type="text" placeholder="e.g. Vintage Denim Jacket" required />

            <label>Category</label>
            <select required defaultValue="">
              <option value="" disabled>Select a category</option>
              <option>Dresses</option>
              <option>Tops & Shirts</option>
              <option>Jeans & Denim</option>
              <option>Jackets</option>
              <option>Other</option>
            </select>

            <label>Clothing Size</label>
            <select required defaultValue="">
              <option value="" disabled>Select size</option>
              <option>XS</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
              <option>Free Size</option>
            </select>

            <label>Item Condition</label>
            <select required defaultValue="">
              <option value="" disabled>Select condition</option>
              <option>Like New</option>
              <option>Good</option>
              <option>Fair</option>
            </select>

            <label>Price (Rs.)</label>
            <input type="number" placeholder="Enter price" min="0" required />

            <label>Item Description</label>
            <textarea
              placeholder="Describe your clothing item..."
              rows="4"
              required
            />

            <label>Upload Item Image</label>
            <input type="file" accept="image/*" required />

            <button type="submit" className="primary-button">
              Submit Item →
            </button>
          </form>

          <p className="auth-footer">
            Want to browse items? <Link to="/explore">Explore Collection</Link>
          </p>
        </div>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>
        <p>Fashion finds a second life here.</p>
      </footer>

      {showModal && (
        <DemoModal
          title="Item Submitted (Demo)"
          message="This is a demo website, so your item is not actually saved or published. You will now be taken to the collection."
          buttonText="Continue to Explore"
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default UploadItem;