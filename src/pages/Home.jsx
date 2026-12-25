import { useEffect, useRef, useState } from "react";
import "../App.css";
import Navbar from "../components/Navbar";

const products = [
  {
    name: "Vintage Denim Jacket",
    category: "Pre-loved fashion",
    price: "Rs. 1,850",
    condition: "9/10",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=700",
  },
  {
    name: "Classic Linen Shirt",
    category: "Second-hand clothing",
    price: "Rs. 1,200",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700",
  },
  {
    name: "Everyday Denim",
    category: "Pre-loved fashion",
    price: "Rs. 1,500",
    condition: "8/10",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700",
  },
];

const impactStats = [
  { label: "Clothes given a second life", value: 342 },
  { label: "Items listed by our community", value: 215 },
  { label: "Happy ReWear members", value: 128 },
];

/* Number 0 se target tak ginta hai (jab section screen par aaye) */
function ImpactCard({ label, value, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let begin = null;
    let frame;
    const duration = 1800;

    const step = (time) => {
      if (!begin) begin = time;
      const progress = Math.min((time - begin) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return (
    <div className="impact-card">
      <h3>{count.toLocaleString()}</h3>
      <p>{label}</p>
    </div>
  );
}

function Home() {
  const [liked, setLiked] = useState([]);
  const [toast, setToast] = useState("");
  const [email, setEmail] = useState("");
  const [impactVisible, setImpactVisible] = useState(false);
  const impactRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImpactVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (impactRef.current) observer.observe(impactRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleLike = (name) => {
    const isLiked = liked.includes(name);
    setLiked(isLiked ? liked.filter((n) => n !== name) : [...liked, name]);
    setToast(isLiked ? "Removed from wishlist" : "Added to wishlist ♥");
    setTimeout(() => setToast(""), 2000);
  };

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setToast("Please enter a valid email address");
    } else {
      setToast("Thank you for subscribing! ♥");
      setEmail("");
    }
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <div className="website">
      <div className="announcement">
        Give your clothes a second story. Discover ReWear.
      </div>

      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="hero-section" id="home">
          <div className="hero-content hero-fade">
            <p className="eyebrow">PRE-LOVED. REIMAGINED.</p>

            <h1>
              Good clothes<br />
              deserve a <em>second</em><br />
              story.
            </h1>

            <p className="hero-description">
              Find pre-loved clothing, exchange pieces and give
              forgotten fashion a new purpose.
            </p>

            <div className="hero-buttons">
              <a href="/explore" className="primary-button">
                Explore Collection →
              </a>

              <a href="/about" className="text-button">
                Our Story
              </a>
            </div>

            <div className="hero-note">
              <span>01 /</span> Wear more. Waste less.
            </div>
          </div>

          <div className="hero-image hero-fade">
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1100"
              alt="Clothing collection in a fashion store"
            />

            <div className="image-caption">
              <span>THE ART OF REWEARING</span>
              <span>EST. 2026</span>
            </div>
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="intro-strip">
          <p>PRE-LOVED</p>
          <span>✳</span>
          <p>REIMAGINED</p>
          <span>✳</span>
          <p>REWORN</p>
          <span>✳</span>
          <p>RELOVED</p>
        </section>

        {/* COLLECTION SECTION */}
        <section className="collection-section" id="explore">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2>Pieces with another life.</h2>
            </div>

            <a href="/explore" className="view-link">
              View All →
            </a>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">PRE-LOVED</span>

                  <button
                    type="button"
                    className={`heart-button ${
                      liked.includes(product.name) ? "liked" : ""
                    }`}
                    onClick={() => toggleLike(product.name)}
                    aria-label={`Save ${product.name} to wishlist`}
                  >
                    {liked.includes(product.name) ? "♥" : "♡"}
                  </button>

                  <span className="condition-badge">
                    Condition: {product.condition}
                  </span>
                </div>

                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                  </div>

                  <strong>{product.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* IMPACT COUNTER */}
        <section className="impact-section" ref={impactRef}>
          <p className="eyebrow">OUR COMMUNITY</p>
          <h2>Every pre-loved piece makes a difference.</h2>

          <div className="impact-grid">
            {impactStats.map((stat) => (
              <ImpactCard
                key={stat.label}
                label={stat.label}
                value={stat.value}
                start={impactVisible}
              />
            ))}
          </div>
        </section>

        {/* STORY SECTION */}
        <section className="story-section" id="how-it-works">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1753164597544-a2736833357e?auto=format&fit=crop&fm=jpg&q=85&w=1200"
              alt="Fashion design studio and tailoring materials"
            />
          </div>

          <div className="story-content">
            <p className="eyebrow">A BETTER WAY TO REWEAR</p>

            <h2>
              Less waste.<br />
              More meaning.
            </h2>

            <p>
              Every piece deserves more than one life.
              Exchange clothes, discover pre-loved finds
              and explore creative ways to reuse fabric.
            </p>

            <a href="/how-it-works" className="primary-button">
              How It Works →
            </a>
          </div>
        </section>

        {/* UPCYCLE SECTION */}
        <section className="transform-section" id="transform">
          <p className="eyebrow">THE CREATIVE SIDE OF REUSE</p>

          <h2>
            Give old clothes<br />
            a new purpose.
          </h2>

          <p>
            Turn unused clothing into something useful.
            Discover simple ideas for your next DIY project.
          </p>

          <a href="/upcycle-ideas" className="light-button">
            Upcycle Ideas →
          </a>
        </section>

        {/* THREE STEP OLIVE SECTION */}
        <section className="upload-section" id="upload">
          <div className="upload-heading">
            <p className="eyebrow">A SIMPLE WAY TO START</p>

            <h2>
              One wardrobe.<br />
              More possibilities.
            </h2>
          </div>

          <div className="upload-steps">
            <div className="upload-step">
              <span>01</span>
              <h3>Choose</h3>
              <p>Find clothes you no longer wear.</p>
            </div>

            <div className="upload-step">
              <span>02</span>
              <h3>Share</h3>
              <p>List, exchange or pass them on.</p>
            </div>

            <div className="upload-step">
              <span>03</span>
              <h3>Rewear</h3>
              <p>Give every piece another life.</p>
            </div>
          </div>

          <a href="/upload-item" className="primary-button">
            List an Item →
          </a>
        </section>
      </main>

      {/* TOAST MESSAGE */}
      {toast && <div className="toast">{toast}</div>}

      {/* FOOTER */}
<footer className="footer">
  <a href="/" className="brand">
    rewear<span>studio.</span>
  </a>

  <p>Fashion finds a second life here.</p>

  <span>© 2026 ReWear Studio</span>
</footer>
    </div>
  );
}

export default Home;