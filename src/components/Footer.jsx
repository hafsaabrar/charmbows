import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
      <a
        href="https://wa.me/923430832813?text=Hello%20Charm%20Bows!%20Mujhe%20aapke%20accessories%20ke%20baare%20mein%20puchna%20hai."
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          width="35"
        />
        <span>Chat with us</span>
      </a>

      <footer className="footer bg-dark text-white pt-5 pb-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4 fade-in-up delay-1">
              <h3 className="footer-logo">
                <img src="/img/logo.jpg" width="70px" alt="Charm Bows Logo" />
              </h3>
              <p className="text-white-50 mb-2">Handcrafted with love in Pakistan. 🇵🇰</p>
              <p className="text-white-50">
                Bringing you the most elegant hair accessories and upcoming beautiful jewelry pieces.
              </p>
              <div className="mt-3">
                <span className="badge bg-orange text-white-50 p-2">
                  200+ Happy Customers
                </span>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 mb-4 fade-in-up delay-2">
              <h5 className="mb-3 text-orange">Quick Links</h5>
              <ul className="list-unstyled footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/our-story">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 fade-in-up delay-2">
              <h5 className="mb-3 text-orange">Customer Care</h5>
              <ul className="list-unstyled footer-links">
                <li><Link to="/shipping-policy">Shipping Policy</Link></li>
                <li><Link to="/faqs">FAQs</Link></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 fade-in-up delay-3">
              <h5 className="mb-3 text-orange">Stay Connected</h5>
              <p className="text-white-50">Follow us on social media for new arrivals!</p>
              <div className="d-flex gap-3 mt-3 align-items-center">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/charm__bows?igsh=MW41dHZzYjhqNTR0OQ=="
                  target="_blank"
                  rel="noreferrer"
                  className="text-white social-icon"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1HuET4yRNK/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white social-icon"
                  aria-label="Facebook"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" />
                  </svg>
                </a>

                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@charm.bows?_r=1&_t=ZS-94ElFFwjNsC"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white social-icon"
                  aria-label="TikTok"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <hr className="border-secondary mt-3 mb-3 fade-in-up delay-2" />
          <div className="text-center text-white-50 fade-in-up delay-3">
            <p className="mb-0">&copy; 2026 Charm Bows. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;