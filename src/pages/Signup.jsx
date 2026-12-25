
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import DemoModal from "../components/DemoModal";
import "../App.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("rewear-users")) || [];

    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      setError("This email is already registered. Please log in.");
      return;
    }

    const newUser = {
      name,
      email: email.toLowerCase(),
      password,
    };

    users.push(newUser);
    localStorage.setItem("rewear-users", JSON.stringify(users));

    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/login");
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
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main className="auth-section">
        <div className="auth-card">
          <p className="eyebrow">JOIN THE COMMUNITY</p>

          <h1>Create your <em>account.</em></h1>

          <p className="auth-description">
            Become part of a community that gives clothing a second life.
          </p>

          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              minLength="6"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              minLength="6"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {error && (
              <p className="auth-description" role="alert"
                style={{ color: "#A5593F" }}>
                {error}
              </p>
            )}

            <button type="submit" className="primary-button">
              Create Account →
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Log in</Link>
          </p>

          <Link to="/" className="view-link">
            ← Back to Home
          </Link>
        </div>
      </main>

      {showModal && (
        <DemoModal
          title="Account Created"
          message="Your ReWear Studio account has been created successfully. You can now log in with your email and password."
          buttonText="Continue to Login"
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default Signup;
