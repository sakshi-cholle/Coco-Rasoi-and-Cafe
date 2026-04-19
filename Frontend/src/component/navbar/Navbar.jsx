import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";

function Navbar({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <div className="brand-text">
          <h1>Coco Rasoi and Cafe</h1>
        </div>
      </div>

      {/* HAMBURGER */}
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* NAV LINKS */}
      <ul className={`navbar-links${menuOpen ? " open" : ""}`}>
        <li><Link to="/home" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/menu" onClick={closeMenu}>Menu</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
      </ul>

      {/* RIGHT BUTTONS */}
      <div className="navbar-right">
        <Link to="/cart" className="cart-link" onClick={closeMenu}>
          <button className="cart-btn">
            Cart 🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </Link>
        <button className="login-btn" onClick={handleLogout}>Logout</button>
      </div>

    </nav>
  );
}

export default Navbar;
