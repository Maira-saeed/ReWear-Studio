
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("personal-information");

  useEffect(() => {
    const savedUser = localStorage.getItem("rewear-current-user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    try {
      setUser(JSON.parse(savedUser));
    } catch {
      localStorage.removeItem("rewear-current-user");
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("rewear-current-user");
    navigate("/login");
  };

  const firstLetter = user?.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  const menuItems = [
    {
      id: "personal-information",
      number: "01",
      label: "Personal Information",
    },
    {
      id: "my-listings",
      number: "02",
      label: "My Listings",
    },
    {
      id: "my-wishlist",
      number: "03",
      label: "My Wishlist",
    },
    {
      id: "order-history",
      number: "04",
      label: "Order History",
    },
  ];

  if (!user) return null;

  return (
    <div className="account-page">
      <Navbar />

      <main className="account-container">

        {/* ACCOUNT HERO */}
        <section className="account-hero">

          <div className="account-hero-content">
            <p className="account-eyebrow">
              YOUR REWEAR SPACE
            </p>

            <h1
              style={{
                color: "#F7F3EA",
                WebkitTextFillColor: "#F7F3EA",
                fontFamily: "Georgia, serif",
                fontWeight: 400,
              }}
            >
              A little space
              <br />
              that's{" "}
              <em
                style={{
                  color: "#D18A70",
                  WebkitTextFillColor: "#D18A70",
                  fontStyle: "italic",
                }}
              >
                yours.
              </em>
            </h1>

            <p className="account-hero-description">
              Manage your details, listings and saved pieces
              all in one place.
            </p>
          </div>

          <div className="account-hero-user">
            <div className="account-avatar">
              {firstLetter}
            </div>

            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span>REWEAR MEMBER</span>
            </div>
          </div>

        </section>

        {/* DASHBOARD */}
        <div className="account-dashboard">

          {/* SIDEBAR */}
          <aside className="account-sidebar">

            <p className="account-sidebar-title">
              YOUR ACCOUNT
            </p>

            <nav className="account-menu">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={
                    activeTab === item.id ? "selected" : ""
                  }
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className="account-menu-number">
                    {item.number}
                  </span>

                  {item.label}

                  <span className="account-menu-arrow">
                    →
                  </span>
                </a>
              ))}
            </nav>

            <div className="account-sidebar-bottom">

              <p>Ready for something new?</p>

              <Link to="/explore">
                Explore Collection →
              </Link>

              <button
                className="account-logout"
                onClick={handleLogout}
              >
                <span>↗</span> Log Out
              </button>

            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="account-content">

            {/* 01 PERSONAL INFORMATION */}
            <section
              className="account-card"
              id="personal-information"
            >
              <div className="account-card-heading">

                <div>
                  <p className="account-section-label">
                    YOUR DETAILS
                  </p>

                  <h2>Personal Information</h2>
                </div>

                <span className="account-number">
                  01
                </span>

              </div>

              <p className="account-card-description">
                Your account information is displayed below.
              </p>

              <div className="account-info-grid">

                <div className="account-info-item">
                  <span>FULL NAME</span>
                  <h3>{user.name}</h3>
                </div>

                <div className="account-info-item">
                  <span>EMAIL ADDRESS</span>
                  <h3>{user.email}</h3>
                </div>

              </div>
            </section>

            {/* 02 MY LISTINGS */}
            <section
              className="account-card"
              id="my-listings"
            >
              <div className="account-card-heading">

                <div>
                  <p className="account-section-label">
                    YOUR CONTRIBUTION
                  </p>

                  <h2>My Listings</h2>
                </div>

                <span className="account-number">
                  02
                </span>

              </div>

              <div className="account-empty-state">

                <div className="account-empty-icon">
                  ✳
                </div>

                <h3>Your listings will appear here.</h3>

                <p>
                  Give your pre-loved clothes a new home.
                  Start by listing an item.
                </p>

                <Link
                  to="/upload-item"
                  className="account-action-link"
                >
                  List an Item →
                </Link>

              </div>
            </section>

            {/* 03 MY WISHLIST */}
            <section
              className="account-card"
              id="my-wishlist"
            >
              <div className="account-card-heading">

                <div>
                  <p className="account-section-label">
                    SAVED FOR LATER
                  </p>

                  <h2>My Wishlist</h2>
                </div>

                <span className="account-number">
                  03
                </span>

              </div>

              <div className="account-empty-state">

                <div className="account-empty-icon">
                  ♡
                </div>

                <h3>Your favourite pieces, all together.</h3>

                <p>
                  Keep track of the clothing items you
                  have saved for later.
                </p>

                <Link
                  to="/wishlist"
                  className="account-action-link"
                >
                  View My Wishlist →
                </Link>

              </div>
            </section>

            {/* 04 ORDER HISTORY */}
            <section
              className="account-card"
              id="order-history"
            >
              <div className="account-card-heading">

                <div>
                  <p className="account-section-label">
                    YOUR PURCHASES
                  </p>

                  <h2>Order History</h2>
                </div>

                <span className="account-number">
                  04
                </span>

              </div>

              <div className="account-empty-state">

                <div className="account-empty-icon">
                  ↗
                </div>

                <h3>No orders to show yet.</h3>

                <p>
                  When you purchase something, your order
                  details will appear here.
                </p>

                <Link
                  to="/explore"
                  className="account-action-link"
                >
                  Discover Pre-Loved Pieces →
                </Link>

              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
