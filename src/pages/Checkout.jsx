import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { items } from "../data/products";
import "../App.css";

function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find(
    (product) => product.id === Number(id)
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    navigate(`/order-confirmation/${id}`, {
      state: {
        name: form.get("fullName"),
        phone: form.get("phone"),
        address: form.get("address"),
      },
    });
  };

  if (!item) {
    return (
      <div className="website">
        <Navbar />
        <main className="checkout-not-found">
          <h1>Product not found</h1>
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

      <main className="checkout-page">
        <div className="checkout-heading">
          <p className="eyebrow">ALMOST YOURS</p>
          <h1>Complete your <em>order.</em></h1>
          <p>
            Just a few details before this pre-loved piece finds
            its new home.
          </p>
        </div>

        <div className="checkout-layout">

          {/* DELIVERY FORM */}
          <section className="checkout-form-section">
            <div className="checkout-section-heading">
              <span>01</span>
              <div>
                <h2>Delivery information</h2>
                <p>Where should we send your order?</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="checkout-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="phone">Contact Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="03XX XXXXXXX"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="address">Delivery Address</label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="House number, street, area and city"
                  rows="4"
                  required
                />
              </div>

              <div className="checkout-payment">
                <div className="checkout-section-heading">
                  <span>02</span>
                  <div>
                    <h2>Payment method</h2>
                    <p>Choose how you would like to pay.</p>
                  </div>
                </div>

                <label className="cod-option">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    defaultChecked
                  />
                  <span>
                    <strong>Cash on Delivery</strong>
                    <small>Pay when your order arrives.</small>
                  </span>
                </label>
              </div>

              <button type="submit" className="checkout-submit">
                Place Order <span>→</span>
              </button>

              <p className="checkout-demo-note">
                Demo checkout: no real payment will be collected.
              </p>
            </form>
          </section>

          {/* ORDER SUMMARY */}
          <aside className="checkout-summary">
            <p className="checkout-summary-label">YOUR SELECTION</p>
            <h2>Order summary</h2>

            <div className="checkout-product">
              <div className="checkout-product-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="checkout-product-info">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>Size: {item.size}</p>
                <p>Condition: {item.condition}</p>
                <strong>
                  Rs. {item.price.toLocaleString("en-PK")}
                </strong>
              </div>
            </div>

            <div className="checkout-price-row">
              <span>Item price</span>
              <span>Rs. {item.price.toLocaleString("en-PK")}</span>
            </div>

            <div className="checkout-price-row">
              <span>Delivery</span>
              <span>Calculated separately</span>
            </div>

            <div className="checkout-total">
              <span>Subtotal</span>
              <strong>
                Rs. {item.price.toLocaleString("en-PK")}
              </strong>
            </div>

            <p className="checkout-summary-note">
              A second life for clothing. A thoughtful choice for you.
            </p>

            <Link to={`/product/${item.id}`} className="checkout-edit-link">
              ← Back to product
            </Link>
          </aside>

        </div>
      </main>
    </div>
  );
}

export default Checkout;