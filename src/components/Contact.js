import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-container">
      <h1>Contact Us</h1>
      <p className="tagline">We'd love to hear from you!</p>

      <div className="contact-boxes">
        {/* Contact Form */}
        <div className="contact-form">
          <h3>Send a Message</h3>
          <form action="https://formspree.io/f/xblkkrav" method="POST">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="_replyto" placeholder="Your Email" required />
            <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="contact-info">
          <h3>Reach Us</h3>
          <p>📞 +971 54 571 2407 | +971 4 225 2013</p>
          <p>
            📧 <a href="mailto:khanalk055@gmail.com">khanalk055@gmail.com</a>
          </p>
          <p>
            📍 Office # R118 - 203-C-70, Digibiz Business Center L.L.C.,<br />
            Al Suq Al Kabeer, Bur Dubai, Dubai - U.A.E.
          </p>

          <div className="map">
            <iframe
              title="Company Location"
              src="https://www.google.com/maps?q=Digibiz+Business+Center,+Bur+Dubai,+Dubai,+UAE&output=embed"
              width="100%"
              height="200"
              style={{ border: "0", borderRadius: "8px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
