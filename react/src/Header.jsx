import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function Header() {
  const [showPopup, setShowPopup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  function validate() {
    if (!username.trim()) return "Username is required";
    if (username.length < 3) return "Username must be at least 3 characters";
    if (!/^[a-zA-Z0-9]+$/.test(username))
      return "Only letters & numbers allowed";
    if (!password.trim()) return "Password is required";
    if (password.length < 6) return "Min 6 characters required";
    if (!/^(?=.*[A-Z])(?=.*[0-9]).+$/.test(password))
      return "Need 1 uppercase & 1 number";
    return "";
  }

  function handleLogin() {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setIsLoggedIn(true);
    setShowPopup(false);
    setError("");
    navigate("/user");
  }

  return (
    <>
      {/* ───── Navbar/Header ───── */}
      <nav className="nav">

        {/* Logo */}
        <div className="logo">
          <span className="logo-main">🏛️ Ente Panchayath</span> 
        </div>

        {/* Menu */}
        <div className="nav-links">
          <span className="active">Home</span>
          <span>About</span>
          <span>Emergency</span>
          <span>HelpDesk</span>
        </div>

        {/* Login / User */}
        {isLoggedIn ? (
          <div className="user-info">👤 {username}</div>
        ) : (
          <button className="login-btn" onClick={() => setShowPopup(true)}>
            Login
          </button>
        )}
      </nav>

      {/* ───── Login Popup ───── */}
      {showPopup && (
        <div className="overlay">
          <div className="popup">
            <h2>Login</h2>

            {error && <p className="error-msg">{error}</p>}

            <input
              type="text"
              placeholder="Username"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="buttons">
              <button className="login-btn" onClick={handleLogin}>
                Login
              </button>

              <button
                className="close-btn"
                onClick={() => {
                  setShowPopup(false);
                  setError("");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;