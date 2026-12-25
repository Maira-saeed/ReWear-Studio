
import { Link } from "react-router-dom";
import "../App.css";

const ideas = [
  {
    title: "Denim Tote Bag",
    description: "Transform old denim jeans into a reusable everyday bag.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=700"
  },
  {
    title: "Creative Shirt Styling",
    description: "Give an old shirt a fresh look with creative styling.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
  },
  {
    title: "Fabric Accessories",
    description: "Reuse leftover fabric to create simple accessories.", 
    image: "https://images.unsplash.com/photo-1586216583179-20b23ef9dd5f?w=800&q=80"
  }
];

function UpcycleIdeas() {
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
          <Link to="/upcycle-ideas">Upcycle Ideas</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login">Log in</Link>
          <Link to="/upload-item" className="sell-button">
            List an item ↗
          </Link>
        </div>
      </header>

      <main className="upcycle-main">
        <p className="eyebrow">CREATIVITY MEETS SUSTAINABILITY</p>
        <h1>Give old clothes a <em>new story.</em></h1>

        <p className="upcycle-subtitle">
          Explore simple ideas to reuse, redesign and reimagine your wardrobe.
        </p>

        <div className="upcycle-grid">
          {ideas.map((idea) => (
            <article className="upcycle-card" key={idea.title}>
              <div className="upcycle-image">
                <img src={idea.image} alt={idea.title} />
              </div>

              <div className="upcycle-info">
                <h3>{idea.title}</h3>
                <p>{idea.description}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="upcycle-cta">
          <p className="eyebrow">START YOUR TRANSFORMATION</p>
          <h2>One old piece. <em>Endless possibilities.</em></h2>
          <p>
            Have clothes you no longer use? Give them another purpose.
          </p>
          <Link to="/upload-item" className="primary-button">
            Share an item →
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

export default UpcycleIdeas;
