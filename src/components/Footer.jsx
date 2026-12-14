
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="elora-footer">

      <div className="container">
        <div className="row g-4 footer-main">

          {/* BRAND */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="footer-brand">
              <span className="footer-logo">É.</span>
              <span>
                <strong>ÉLORA</strong>
                <small>BAGS & ACCESSORIES</small>
              </span>
            </Link>

            <p className="footer-description">
              Discover timeless elegance with our exclusive collection
              of handbags and accessories. Designed to make every
              moment unforgettable.
            </p>

            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer">PI</a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Explore</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/gallery">Our Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* COLLECTION */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Collections</h5>
            <ul className="footer-links">
              <li><Link to="/gallery">Classic Bags</Link></li>
              <li><Link to="/gallery">Shoulder Bags</Link></li>
              <li><Link to="/gallery">Luxury Handbags</Link></li>
              <li><Link to="/gallery">Everyday Bags</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Get In Touch</h5>
            <ul className="footer-contact">
              <li>✉ hello@elora.com</li>
              <li>☎ +92 300 1234567</li>
              <li>⌖ Karachi, Pakistan</li>
            </ul>

            <p className="footer-note">
              Elegance in every detail.
            </p>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p>© 2026 ÉLORA. All Rights Reserved.</p>
          <p>Crafted with elegance <span>♥</span></p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
