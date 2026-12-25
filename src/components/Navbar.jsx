
import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  const currentUser = JSON.parse(
    localStorage.getItem("rewear-current-user") || "null"
  );

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        rewear<span>studio.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/upcycle-ideas">Upcycle</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="nav-actions">
        {currentUser ? (
          <Link to="/profile" className="nav-login">
            My Account
          </Link>
        ) : (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        )}

        <Link to="/upload-item" className="nav-upload">
          List an Item
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
