import "./Footer.css";
// Icons ke liye aap react-icons use kar sakte hain,
// ya simple SVG icons import/use kar sakte hain.
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Section 1: Brand & Brief Bio */}
        <div className="footer-brand">
          <h2 className="brand-name">SAFI KHAN</h2>
          <p className="brand-title">Full Stack Web Developer</p>
          <p className="brand-desc">
            Passionate about building fast, responsive, and user-friendly web
            applications using React, Next.js & MERN Stack.
          </p>
        </div>

        {/* Section 2: Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="#about">About Me</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>

            <li>
              <a href="#aboutsecond">Skills</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Section 3: Contact Info */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <ul className="contact-list">
            <li>
              <FaEnvelope className="contact-icon" />
              <a href="mailto:safi.khan602267@gmail.com">
                safi.khan602267@gmail.com
              </a>
            </li>
            <li>
              <FaPhoneAlt className="contact-icon" />
              <a href="tel:+918802186194">+91 8802186194</a>
            </li>
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>Delhi, India (110094)</span>
            </li>
          </ul>
        </div>

        {/* Section 4: Social Handles */}
        <div className="footer-socials">
          <h3>Connect</h3>
          <div className="social-icons">
            <a
              href="https://github.com/dev-safikhan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/safi-khan-safi-khan-dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Credit */}
      <div className="footer-bottom">
        <p>© {currentYear} Safi Khan. All rights reserved.</p>
        <p className="built-with">
          Built with <FaHeart className="heart-icon" /> using React &
          Tailwind/CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
