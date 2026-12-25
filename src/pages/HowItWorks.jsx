
import { Link } from "react-router-dom";
import "../App.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore pre-loved clothing and discover unique pieces.",
  },
  {
    number: "02",
    title: "Choose",
    description: "Find an item you love and view its details.",
  },
  {
    number: "03",
    title: "Share",
    description: "Upload clothes you no longer use and give them another life.",
  },
  {
    number: "04",
    title: "Reimagine",
    description: "Explore creative upcycling ideas and reuse old clothing.",
  },
];

function HowItWorks() {
  return (
    <div className="website how-it-works-page">
      <header className="navbar">
        <Link to="/" className="brand">
          rewear<span>studio.</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/upcycle-ideas">Upcycle Ideas</Link>
          <Link to="/how-it-works">How it works</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login">Log in</Link>
          <Link to="/upload-item" className="sell-button">
            List an item ↗
          </Link>
        </div>
      </header>

      <main className="how-main">
        <section className="how-intro">
          <p className="eyebrow">SIMPLE. THOUGHTFUL. SUSTAINABLE.</p>
          <h1>How ReWear <em>Works.</em></h1>

          <p className="how-subtitle">
            Giving clothes a second life is simple. Follow these steps
            to discover, share and reimagine fashion.
          </p>
        </section>

        <section className="how-steps">
          {steps.map((step) => (
            <article className="how-step-card" key={step.number}>
              <p className="how-step-number">{step.number}</p>
              <h2>{step.title}</h2>
              <p className="how-step-description">
                {step.description}
              </p>
            </article>
          ))}
        </section>

        <section className="how-cta">
          <h2>Ready to give clothes a <em>second story?</em></h2>
          <p>Start exploring the ReWear community.</p>
          <Link to="/explore" className="how-cta-link">
            Explore collection →
          </Link>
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

export default HowItWorks;
