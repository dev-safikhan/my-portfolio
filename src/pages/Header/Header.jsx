import { useState } from "react";
import "./Header.css";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header-container">
      <div className="header-content">
        {/* Logo Section */}
        <a href="#hero" className="logo">
          Safi<span className="logo-accent">.dev</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="#experience" onClick={() => setIsMobileMenuOpen(false)}>
                Experience
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </a>
            </li>
            <li className="nav-item">
              <a href="#aboutsecond" onClick={() => setIsMobileMenuOpen(false)}>
                Skills
              </a>
            </li>
          </ul>

          {/* Mobile CTA Button */}
          <div className="mobile-cta">
            <a
              href="/Resume_Safi_Khan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hire"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaDownload style={{ marginRight: "8px" }} /> Download Resume
            </a>
          </div>
        </nav>

        {/* Desktop Action Button */}
        <div className="header-actions">
          <a
            href="/Resume_Safi_Khan.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hire"
          >
            <FaDownload style={{ marginRight: "8px" }} /> Download Resume
          </a>

          {/* Mobile Toggle Button */}
          <button
            className="mobile-toggle-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;