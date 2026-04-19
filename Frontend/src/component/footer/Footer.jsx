import React from 'react'
import "./Footer.css";

function Footer() {
  return (
    <div>
       <footer className="Footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Coco Rasoi and Cafe</h2>
          <p>where mithaas meets moments</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📍 Pune, Maharashtra</p>
          <p>📞 +91 12345 67890</p>
          <p>✉️ cocobakes@email.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Coco Rasoi and Cafe. All rights reserved.</p>
      </div>
    </footer>
    </div>
  )
}

export default Footer
