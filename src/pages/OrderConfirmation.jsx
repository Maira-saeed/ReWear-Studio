import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { items } from "../data/products";
import "../App.css";

function OrderConfirmation() {
  const { id } = useParams();
  const { state } = useLocation();

  const item = items.find((product) => product.id === Number(id));

  const [status, setStatus] = useState("placed"); // "placed" | "cancelled"
  const [showDialog, setShowDialog] = useState(false);

  const isCancelled = status === "cancelled";

  const confirmCancel = () => {
    setStatus("cancelled");
    setShowDialog(false);
  };

  return (
    <div className="website">
      <Navbar />

      <main className="order-page">
        {/* TOP: icon + heading */}
        <div className="order-hero">
          <div className={`order-icon ${isCancelled ? "cancelled" : ""}`}>
            {isCancelled ? "✕" : "✓"}
          </div>

          <p className="eyebrow">
            {isCancelled ? "ORDER UPDATE" : "THANK YOU"}
          </p>

          <h1>
            {isCancelled ? (
              <>Order <em>cancelled.</em></>
            ) : (
              <>Order <em>confirmed!</em></>
            )}
          </h1>

          <p className="order-text">
            {isCancelled
              ? "Your order has been cancelled successfully. You can always find another piece you love."
              : "Thank you for choosing pre-loved fashion. Your order has been placed successfully."}
          </p>

          <span className="order-ref">
            {isCancelled
              ? `Order #${id} • Cancelled`
              : `Order Reference #${id}`}
          </span>
        </div>

        {/* SIRF ORDER PLACED HONE PAR DIKHAO */}
        {!isCancelled && (
          <>
            {/* PROGRESS TRACKER */}
            <div className="order-tracker-card">
              <p className="order-box-label">ORDER STATUS</p>

              <div className="order-tracker">
                <div className="tracker-step done">
                  <span>✓</span>
                  <p>Order placed</p>
                </div>
                <div className="tracker-line done" />
                <div className="tracker-step">
                  <span>2</span>
                  <p>Preparing</p>
                </div>
                <div className="tracker-line" />
                <div className="tracker-step">
                  <span>3</span>
                  <p>Delivered</p>
                </div>
              </div>
            </div>

            {/* PRODUCT + DELIVERY DETAILS */}
            {item && (
              <div className="order-details">
                <div className="order-box">
                  <p className="order-box-label">YOUR PIECE</p>

                  <div className="order-product">
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h3>{item.name}</h3>
                      <p>
                        Size {item.size} • {item.condition}
                      </p>
                      <strong>
                        Rs. {item.price.toLocaleString("en-PK")}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="order-box">
                  <p className="order-box-label">DELIVERY DETAILS</p>

                  <ul className="order-info-list">
                    <li>
                      <span>Name</span>
                      <strong>{state?.name || "—"}</strong>
                    </li>
                    <li>
                      <span>Phone</span>
                      <strong>{state?.phone || "—"}</strong>
                    </li>
                    <li>
                      <span>Address</span>
                      <strong>{state?.address || "—"}</strong>
                    </li>
                    <li>
                      <span>Payment</span>
                      <strong>Cash on Delivery</strong>
                    </li>
                    <li>
                      <span>Status</span>
                      <strong className="status-placed">Order placed</strong>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </>
        )}

        {/* BUTTONS */}
        <div className="order-actions">
          <Link to="/explore" className="primary-button">
            {isCancelled ? "Continue Shopping →" : "Continue Exploring →"}
          </Link>

          {isCancelled && (
            <Link to="/" className="secondary-button">
              Back to Home
            </Link>
          )}

          {!isCancelled && (
            <button
              type="button"
              className="cancel-order-button"
              onClick={() => setShowDialog(true)}
            >
              Cancel Order
            </button>
          )}
        </div>
      </main>

      {/* CONFIRMATION DIALOG */}
      {showDialog && (
        <div className="dialog-backdrop" onClick={() => setShowDialog(false)}>
          <div
            className="dialog-box"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Cancel this order?</h3>
            <p>
              Are you sure you want to cancel this order?
              This action cannot be undone.
            </p>

            <div className="dialog-buttons">
              <button
                type="button"
                className="dialog-keep"
                onClick={() => setShowDialog(false)}
              >
                No, Keep Order
              </button>

              <button
                type="button"
                className="dialog-cancel"
                onClick={confirmCancel}
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderConfirmation;