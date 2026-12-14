
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg elora-navbar">

      <div className="container-fluid px-lg-5">

        {/* BRAND LOGO */}
        <Link to="/" className="navbar-brand elora-brand">

          <div className="brand-symbol">É.</div>

          <div className="brand-name">
            <h2>ÉLORA</h2>
            <span>BAGS & ACCESSORIES</span>
          </div>

        </Link>

        {/* MOBILE TOGGLER */}
        <button
          className="navbar-toggler elora-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#eloraNavbar"
          aria-controls="eloraNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVIGATION LINKS */}
        <div
          className="collapse navbar-collapse"
          id="eloraNavbar"
        >

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                HOME
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                ABOUT
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/gallery">
                GALLERY
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                CONTACT
              </Link>
            </li>

          </ul>

          {/* CONTACT BUTTON */}
          <Link to="/contact" className="navbar-contact-btn">
            LET'S TALK <span>↗</span>
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
