import React from 'react';
import './Footer.css'; // Make sure this file exists in the same folder

function Footer() {
  return (
    <footer className="footer">
      {/* Top Section */}
      <div className="footer-top">
        <div className="company-info">
          
        </div>

        <div className="contact-info">
          <p>📞 +971 54 571 2407 | +971 4 225 2013</p>
          <p>
            📧 <a href="mailto:khanalk055@gmail.com">khanalk055@gmail.com</a>
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Krishna & Amar L.L.C. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
