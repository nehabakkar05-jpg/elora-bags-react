
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <>
      {/* ABOUT HERO */}
      <section className="about-hero">

        <div className="about-hero-content">
          <span className="eyebrow">WELCOME TO ÉLORA</span>

          <h1>
            The Beauty of<br />
            <span>Timeless Elegance.</span>
          </h1>

          <p>
            More than just handbags, ÉLORA represents
            confidence, individuality and a passion
            for timeless fashion.
          </p>

          <Link to="/gallery" className="about-hero-btn">
            EXPLORE OUR COLLECTION ↗
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85"
            alt="Elegant ÉLORA handbag"
          />
        </div>

      </section>


      {/* OUR STORY */}
      <section className="about-story">

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85"
            alt="Luxury handbag collection"
          />

          <div className="story-image-label">
            <span>THE ÉLORA IDENTITY</span>
            <h3>Style Beyond<br />Seasons.</h3>
          </div>
        </div>

        <div className="story-content">

          <span className="eyebrow">OUR STORY</span>

          <h2>
            A Story of Style,<br />
            <span>Grace & Confidence.</span>
          </h2>

          <p>
            ÉLORA was created with a simple belief:
            every woman deserves accessories that
            reflect her unique personality and style.
          </p>

          <p>
            We celebrate the beauty of thoughtful
            designs, elegant details and timeless
            silhouettes. Our collections bring together
            modern trends and classic sophistication.
          </p>

          <p>
            Every bag tells a story. Let yours be one
            of confidence, beauty and individuality.
          </p>

          <Link to="/gallery" className="story-link">
            VIEW OUR COLLECTION ↗
          </Link>

        </div>

      </section>


      {/* BRAND PHILOSOPHY */}
      <section className="about-philosophy">

        <span className="eyebrow">WHAT WE BELIEVE IN</span>

        <h2>
          Our Philosophy of<br />
          <span>Everyday Luxury.</span>
        </h2>

        <p>
          We believe true elegance is not about following
          every trend. It is about finding your own style
          and expressing it with confidence.
        </p>

        <div className="philosophy-divider"></div>

        <h3>“Elegance is an attitude, not just an accessory.”</h3>

      </section>


      {/* VALUES SECTION */}
      <section className="about-values">

        <div className="values-heading">
          <span className="eyebrow">THE ÉLORA DIFFERENCE</span>
          <h2>What Makes Us <span>Special?</span></h2>
          <p>
            The little details that make every style
            meaningful.
          </p>
        </div>

        <div className="values-grid">

          <div className="value-card">
            <div className="value-icon">✦</div>
            <h3>Timeless Style</h3>
            <p>
              Elegant designs inspired by beauty
              that never goes out of fashion.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">◇</div>
            <h3>Beautiful Details</h3>
            <p>
              Thoughtfully selected styles with
              attention to every little detail.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">♡</div>
            <h3>Individuality</h3>
            <p>
              Collections that celebrate your
              personality and unique expression.
            </p>
          </div>

        </div>

      </section>


      {/* BRAND QUOTE */}
      <section className="about-quote">

        <span className="about-quote-mark">“</span>

        <h2>
          Carry Your Style.<br />
          <span>Own Your Story.</span>
        </h2>

        <p>ÉLORA — BAGS & ACCESSORIES</p>

      </section>


      {/* CONTACT SECTION */}
      <section className="about-contact">

        <div>
          <span className="eyebrow">YOUR STYLE JOURNEY STARTS HERE</span>

          <h2>
            Let's Find Your<br />
            <span>Perfect Bag.</span>
          </h2>

          <p>
            Explore our beautiful collection and
            discover a style that feels like you.
          </p>

          <Link to="/contact" className="about-contact-btn">
            CONTACT US ↗
          </Link>
        </div>

        <div className="about-contact-symbol">É.</div>                                                                                                          

      </section>

    </>
  );
}

export default About;
