
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import DemoModal from "../components/DemoModal";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("rewear-users")) || [];

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (!user) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    localStorage.setItem(
      "rewear-current-user",
      JSON.stringify({
        name: user.name,
        email: user.email,
      })
    );

    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/");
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
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Sign in to your <em>account.</em></h1>

          <p className="auth-description">
            Continue your journey towards thoughtful fashion.
          </p>

          <form onSubmit={handleLogin}>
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="auth-description" role="alert"
                style={{ color: "#A5593F" }}>
                {error}
              </p>
            )}

            <button type="submit" className="primary-button">
              Log In →
            </button>
          </form>

          <p className="auth-footer">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>

          <Link to="/" className="view-link">
            ← Back to Home
          </Link>
        </div>
      </main>

      {showModal && (
        <DemoModal
          title="Login Successful"
          message="Welcome back to ReWear Studio!"
          buttonText="Continue to Home"
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default Login;
