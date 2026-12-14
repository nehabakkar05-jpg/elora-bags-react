
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

function Gallery() {

  const [activeCategory, setActiveCategory] = useState("All");

  const bags = [
    {
      id: 1,
      name: "The Classic Elegance",
      category: "Classic Bags",
      image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85",
      number: "01"
    },
    {
      id: 2,
      name: "The Modern Muse",
      category: "Shoulder Bags",
      image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85",
      number: "02"
    },
    {
      id: 3,
      name: "The Signature Piece",
      category: "Luxury Bags",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85",
      number: "03"
    },
    {
      id: 4,
      name: "The Everyday Charm",
      category: "Shoulder Bags",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
      number: "04"
    },
    {
      id: 5,
      name: "The Timeless Beauty",
      category: "Classic Bags",
      image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=85",
      number: "05"
    },
    {
      id: 6,
      name: "The Fashion Statement",
      category: "Luxury Bags",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
      number: "06"
    },
    {
      id: 7,
      name: "The Chic Essential",
      category: "Classic Bags",
      image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85",
      number: "07"
    },
    {
      id: 8,
      name: "The Urban Style",
      category: "Shoulder Bags",
      image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85",
      number: "08"
    },
    {
      id: 9,
      name: "The Luxury Touch",
      category: "Luxury Bags",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85",
      number: "09"
    }
  ];

  const categories = [
    "All",
    "Classic Bags",
    "Shoulder Bags",
    "Luxury Bags"
  ];

  const filteredBags =
    activeCategory === "All"
      ? bags
      : bags.filter((bag) => bag.category === activeCategory);

  return (
    <>
      {/* GALLERY HERO */}
      <section className="gallery-hero">

        <div className="gallery-hero-content">
          <span className="eyebrow">THE WORLD OF ÉLORA</span>

          <h1>
            A Collection of<br />
            <span>Timeless Beauty.</span>
          </h1>

          <p>
            Explore our carefully curated collection
            of elegant handbags. Every style has a
            story, and every detail makes a statement.
          </p>

          <a href="#bag-collection" className="gallery-hero-btn">
            EXPLORE GALLERY ↓
          </a>
        </div>

        <div className="gallery-hero-image">
          <img
            src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85"
            alt="Luxury handbag collection"
          />
        </div>

        <div className="gallery-hero-decoration">ÉLORA</div>

      </section>


      {/* GALLERY INTRO */}
      <section className="gallery-intro">

        <span className="eyebrow">CURATED WITH LOVE</span>

        <h2>
          Find Your <span>Signature Style.</span>
        </h2>

        <p>
          From everyday essentials to statement pieces,
          discover handbags that bring elegance to every occasion.
        </p>

      </section>


      {/* COLLECTION GALLERY */}
      <section className="gallery-collection" id="bag-collection">

        <div className="gallery-heading">
          <div>
            <span className="eyebrow">DISCOVER YOUR FAVORITES</span>
            <h2>Our <span>Gallery</span></h2>
          </div>

          <p>Explore our exclusive handbag collection.</p>
        </div>


        {/* CATEGORY FILTERS */}
        <div className="gallery-filters">

          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>


        {/* BAG CARDS */}
        <div className="gallery-grid">

          {filteredBags.map((bag) => (

            <article className="gallery-card" key={bag.id}>

              <div className="gallery-card-image">

                <img src={bag.image} alt={bag.name} />

                <span className="gallery-card-number">
                  {bag.number}
                </span>

                <div className="gallery-image-overlay">
                  <span>ÉLORA COLLECTION</span>
                </div>

              </div>

              <div className="gallery-card-info">

                <div>
                  <span>{bag.category}</span>
                  <h3>{bag.name}</h3>
                </div>

                <span className="gallery-card-arrow">↗</span>

              </div>

            </article>

          ))}

        </div>

        {filteredBags.length === 0 && (
          <p className="gallery-empty">
            No collections found.
          </p>
        )}

      </section>


      {/* GALLERY QUOTE */}
      <section className="gallery-quote">

        <span className="gallery-quote-mark">“</span>

        <h2>
          Your Bag. Your Style.<br />
          <span>Your Statement.</span>
        </h2>

        <p>THE ÉLORA COLLECTION</p>

      </section>


      {/* FINAL BANNER */}
      <section className="gallery-final-banner">

        <div>
          <span className="eyebrow">MAKE IT YOURS</span>

          <h2>
            Discover Elegance<br />
            <span>In Every Detail.</span>
          </h2>

          <p>
            Have questions about our collection?
            Get in touch with us.
          </p>

          <Link to="/contact" className="gallery-contact-btn">
            CONTACT US ↗
          </Link>
        </div>

        <div className="gallery-final-symbol">É.</div>

      </section>

    </>
  );
}

export default Gallery;
