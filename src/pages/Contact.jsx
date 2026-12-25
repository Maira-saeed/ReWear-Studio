
import { Link } from "react-router-dom";
import "../App.css";

function Contact() {
  return (
    <div className="website">
      <header className="navbar">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login">Log in</Link>
          <Link to="/upload-item" className="sell-button">
            List an item ↗
          </Link>
        </div>
      </header>

      <main className="auth-section">
        <div className="auth-card">
          <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>

          <h1>Let's <em>connect.</em></h1>

          <p className="auth-description">
            Have a question, suggestion or idea? Send us a message.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Subject</label>
            <input type="text" placeholder="What is your message about?" required />

            <label>Your Message</label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              required
            />

            <button type="submit" className="primary-button">
              Send Message →
            </button>
          </form>

          <p className="auth-footer">
            Want to explore our collection? <Link to="/explore">Explore Now</Link>
          </p>

          <Link to="/" className="view-link">
            ← Back to Home
          </Link>
        </div>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>
        <p>Fashion finds a second life here.</p>
        <span>© 2026 ReWear Studio</span>
      </footer>
    </div>
  );
}

export default Contact;
