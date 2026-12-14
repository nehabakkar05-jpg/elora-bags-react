
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="elora-hero">

        <div className="hero-content">
          <span className="eyebrow">ÉLORA — BAGS & ACCESSORIES</span>

          <h1>
            Elegance is<br />
            <span>Always in Style.</span>
          </h1>

          <p>
            Discover timeless handbags designed to express
            your individuality. Where modern fashion meets
            effortless sophistication.
          </p>

          <a href="#collections" className="hero-btn">
            EXPLORE COLLECTION <span>↗</span>
          </a>

          <div className="hero-caption">
            <span>01 / 03</span>
            <span>THE ART OF ELEGANCE</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1100&q=85"
            alt="Elegant luxury handbag"
          />

          <div className="image-label">
            <span>THE SIGNATURE EDIT</span>
            <h3>Carry Your<br />Confidence.</h3>
          </div>
        </div>

        <div className="hero-background-text">ÉLORA</div>

      </section>


      {/* BRAND INTRODUCTION */}
      <section className="brand-intro">

        <span className="eyebrow">A TOUCH OF TIMELESS BEAUTY</span>

        <h2>
          More Than a Bag.<br />
          <span>A Statement of You.</span>
        </h2>

        <p>
          At ÉLORA, we believe that the perfect handbag is
          more than an accessory. It is a reflection of
          personality, confidence and timeless style.
        </p>

        <Link to="/about" className="text-link">
          DISCOVER OUR STORY ↗
        </Link>

      </section>


      {/* COLLECTION SECTION */}
      <section className="collection-section" id="collections">

        <div className="section-heading">

          <div>
            <span className="eyebrow">CURATED FOR YOUR STYLE</span>
            <h2>Our <span>Collections</span></h2>
          </div>

          <p>
            Thoughtfully selected styles for every
            moment, mood and occasion.
          </p>

        </div>

        <div className="collection-grid">

          {/* CARD 1 */}
          <article className="collection-card">

            <div className="collection-image">
              <img
                src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85"
                alt="Classic handbag"
              />

              <span className="collection-number">01</span>
            </div>

            <div className="collection-info">
              <div>
                <span>TIMELESS ESSENTIALS</span>
                <h3>Classic Bags</h3>
              </div>

              <Link to="/gallery" aria-label="Explore classic bags">↗</Link>
            </div>

          </article>


          {/* CARD 2 */}
          <article className="collection-card">

            <div className="collection-image">
              <img
                src="https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85"
                alt="Luxury shoulder bag"
              />

              <span className="collection-number">02</span>
            </div>

            <div className="collection-info">
              <div>
                <span>EVERYDAY SOPHISTICATION</span>
                <h3>Shoulder Bags</h3>
              </div>

              <Link to="/gallery" aria-label="Explore shoulder bags">↗</Link>
            </div>

          </article>


          {/* CARD 3 */}
          <article className="collection-card">

            <div className="collection-image">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85"
                alt="Designer handbag"
              />

              <span className="collection-number">03</span>
            </div>

            <div className="collection-info">
              <div>
                <span>MADE TO STAND OUT</span>
                <h3>Statement Bags</h3>
              </div>

              <Link to="/gallery" aria-label="Explore statement bags">↗</Link>
            </div>

          </article>

        </div>

      </section>


      {/* FEATURE SECTION */}
      <section className="feature-section">

        <div className="feature-image">
          <img
            src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=85"
            alt="Premium fashion handbag"
          />
        </div>

        <div className="feature-content">

          <span className="eyebrow">THE ÉLORA EXPERIENCE</span>

          <h2>
            Designed to<br />
            <span>Make You Feel</span><br />
            Extraordinary.
          </h2>

          <p>
            From elegant silhouettes to beautiful details,
            every style in our collection celebrates
            individuality and effortless fashion.
          </p>

          <div className="feature-points">

            <div>
              <span>✦</span>
              <p>Timeless & Elegant Designs</p>
            </div>

            <div>
              <span>✦</span>
              <p>Style for Every Occasion</p>
            </div>

            <div>
              <span>✦</span>
              <p>Beautifully Curated Collections</p>
            </div>

          </div>

          <Link to="/about" className="feature-btn">
            OUR STORY <span>↗</span>
          </Link>

        </div>

      </section>


      {/* QUOTE SECTION */}
      <section className="quote-section">

        <span className="quote-mark">“</span>

        <h2>
          Fashion fades.<br />
          <span>Elegance is eternal.</span>
        </h2>

        <p>THE ÉLORA PHILOSOPHY</p>

      </section>


      {/* CONTACT BANNER */}
      <section className="contact-banner">

        <div>
          <span className="eyebrow">LET'S CONNECT</span>

          <h2>
            Find Your Perfect<br />
            <span>Everyday Statement.</span>
          </h2>

          <p>
            Have a question or need assistance?
            We would love to hear from you.
          </p>

          <Link to="/contact" className="contact-btn">
            GET IN TOUCH ↗
          </Link>
        </div>

        <div className="contact-decoration">É.</div>

      </section>

    </>
  );
}

export default Home;
