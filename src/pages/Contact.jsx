
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting ÉLORA! Your message is ready.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <>
      {/* CONTACT HERO */}
      <section className="contact-hero">

        <div className="contact-hero-content">
          <span className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>

          <h1>
            Let's Start a<br />
            <span>Beautiful Conversation.</span>
          </h1>

          <p>
            Have a question about our collections or need
            assistance? We are always happy to connect with you.
          </p>

          <a href="#contact-details" className="contact-hero-btn">
            GET IN TOUCH ↘
          </a>
        </div>

        <div className="contact-hero-image">
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85"
            alt="ÉLORA luxury handbag"
          />
        </div>

      </section>


      {/* CONTACT DETAILS */}
      <section className="contact-details" id="contact-details">

        <div className="contact-section-heading">
          <span className="eyebrow">CONNECT WITH ÉLORA</span>

          <h2>
            We're Here for <span>You.</span>
          </h2>

          <p>
            Reach out to us through any of the following
            channels. We'd be delighted to assist you.
          </p>
        </div>

        <div className="contact-info-grid">

          <div className="contact-info-card">
            <div className="contact-info-icon">✉</div>
            <h3>Email Us</h3>
            <p>Have a question? Send us an email.</p>
            <a href="mailto:hello@elora.com">hello@elora.com</a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">☎</div>
            <h3>Call Us</h3>
            <p>We are happy to assist you.</p>
            <a href="tel:+923001234567">+92 300 1234567</a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">⌖</div>
            <h3>Our Location</h3>
            <p>Find us in the beautiful city of</p>
            <span>Karachi, Pakistan</span>
          </div>

        </div>

      </section>


      {/* CONTACT FORM */}
      <section className="contact-form-section">

        <div className="contact-form-image">
          <img
            src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=85"
            alt="Elegant handbag"
          />

          <div className="form-image-caption">
            <span>THE ÉLORA EXPERIENCE</span>
            <h3>Elegance in<br />Every Detail.</h3>
          </div>
        </div>

        <div className="contact-form-content">

          <span className="eyebrow">SEND US A MESSAGE</span>

          <h2>
            Let's Talk <span>Style.</span>
          </h2>

          <p>
            Fill out the form below and tell us how
            we can help you.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-row">

              <div className="contact-input-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="contact-input-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is your message about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              SEND MESSAGE <span>↗</span>
            </button>

          </form>

        </div>

      </section>


      {/* BUSINESS HOURS */}
      <section className="business-hours">

        <span className="eyebrow">WHEN TO REACH US</span>

        <h2>
          We're Always Happy<br />
          <span>To Connect.</span>
        </h2>

        <div className="hours-card">

          <div className="hours-row">
            <span>Monday – Friday</span>
            <strong>9:00 AM – 6:00 PM</strong>
          </div>

          <div className="hours-row">
            <span>Saturday</span>
            <strong>10:00 AM – 4:00 PM</strong>
          </div>

          <div className="hours-row">
            <span>Sunday</span>
            <strong>Closed</strong>
          </div>

        </div>

      </section>


      {/* FINAL CONTACT BANNER */}
      <section className="contact-final-banner">

        <div>
          <span className="eyebrow">THANK YOU FOR CHOOSING ÉLORA</span>

          <h2>
            Your Style.<br />
            <span>Your Story.</span>
          </h2>

          <p>
            Explore our collections and find the perfect
            accessory to express yourself.
          </p>

          <Link to="/gallery" className="contact-final-btn">
            EXPLORE COLLECTION ↗
          </Link>
        </div>

        <div className="contact-final-symbol">É.</div>

      </section>

    </>
  );
}

export default Contact;
