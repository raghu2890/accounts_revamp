import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/">
              <img
                src="/assets/Afbex_accounts.png"
                alt="AFBEX Accounts"
                className="footer-logo"
              />
            </Link>
            <p style={{ color: '#D9D9D9', marginTop: 16, maxWidth: 320, fontSize: 14, lineHeight: 1.65 }}>
              Cloud-based GST invoicing, billing, inventory, accounting, and AI OCR software built
              for Indian and global businesses by Afucent Technologies.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Help &amp; Resources</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(140px, 1fr))', gap: 24 }}>
              <div>
                <h4 className="footer-subheading">Quick Links</h4>
                <ul className="footer-link-list">
                  <li>
                    <Link to="/">Overview</Link>
                  </li>
                  <li>
                    <Link to="/pricing">Pricing</Link>
                  </li>
                  <li>
                    <Link to="/partner">Register as Partner</Link>
                  </li>
                  <li>
                    <Link to="/app-preview">Plans &amp; Roles Preview</Link>
                  </li>
                  <li>
                    <Link to="/onboard">Workspace Onboarding</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="footer-subheading">Our Policies</h4>
                <ul className="footer-link-list">
                  <li>
                    <Link to="/terms-and-conditions">Terms and Conditions</Link>
                  </li>
                  <li>
                    <Link to="/privacy-policy">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to="/shipping-and-delivery">Shipping and Delivery</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Get in touch</h3>
            <h4 className="footer-subheading">Support</h4>
            <ul className="footer-link-list">
              <li>
                <Link to="/cancellation-and-refund">Cancellation &amp; Refund</Link>
              </li>
              <li>
                <Link to="/contact-us">Contact Us</Link>
              </li>
              <li>
                <Link to="/faq">FAQ &amp; Help Desk</Link>
              </li>
              <li>
                <a href="mailto:afucent@gmail.com">afucent@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />
        <p className="footer-copyright">
          © 2026, Afucent Technologies Pvt. Ltd. | AFBEX Accounts. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
