import { useState } from 'react';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Hamburger Menu */}
        <button
          className="hamburger-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Little Lemon Logo - Center */}
        <div className="header-logo">
          <img
            src="/Little Lemon.jpg"
            alt="Little Lemon Restaurant Logo"
            className="little-lemon-img"
          />
        </div>

        {/* Main Logo - Right */}
        <div className="header-branding">
          <img src="/Logo.png" alt="Restaurant Logo" className="main-logo" />
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <nav className="mobile-nav" role="navigation">
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>
            Menu
          </a>
          <a href="#reservations" onClick={() => setMenuOpen(false)}>
            Reservations
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
