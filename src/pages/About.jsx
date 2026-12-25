
import { Link } from "react-router-dom";
import "../App.css";

function About() {
  return (
    <div className="website about-page">
      <header className="navbar">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/about">About</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login">Log in</Link>
          <Link to="/upload-item" className="sell-button">
            List an item ↗
          </Link>
        </div>
      </header>

      <main>
        <section className="story-section">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1603400521630-9f2de124b33b?w=1200&q=85"
              alt="Neutral-toned clothing arranged on a wardrobe rack"
            />
          </div>

          <div className="story-content">
            <p className="eyebrow">OUR STORY</p>
            <h1>Fashion deserves a <em>second life.</em></h1>

            <p>
              ReWear Studio is a clothing reuse and upcycling platform
              created to make fashion more thoughtful and sustainable.
            </p>

            <p>
              We connect people who want to share, exchange and
              rediscover pre-loved clothing.
            </p>

            <Link to="/explore" className="primary-button">
              Explore ReWear →
            </Link>
          </div>
        </section>

        <section className="transform-section">
          <p className="eyebrow">OUR PURPOSE</p>
          <h2>Wear more.<br /><em>Waste less.</em></h2>

          <p>
            Our goal is to encourage clothing reuse, inspire creativity
            and help people make better use of what they already own.
          </p>
        </section>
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

export default About;
