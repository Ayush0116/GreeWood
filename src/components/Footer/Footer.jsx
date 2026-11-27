import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, ExternalLinkIcon } from '../../assets/icons';
import businessInfo from '../../data/business';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer-root">
      {/* Upper Footer Grid */}
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Brand & Polished Description */}
          <div className="footer-col footer-col--brand">
            <Link to="/" className="footer-logo" aria-label="Greenwood Kitchen Home">
              <span className="footer-logo__primary">GREENWOOD</span>
              <span className="footer-logo__secondary">KITCHEN</span>
            </Link>
            <p className="footer-description">
              We are India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation.
            </p>
            <p className="footer-tagline">
              {businessInfo.tagline}
            </p>
          </div>

          {/* Core Services Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              <li>
                <Link to="/services/modular-kitchen" className="footer-link">Modular Kitchen</Link>
              </li>
              <li>
                <Link to="/services/wardrobes" className="footer-link">Wardrobes</Link>
              </li>
              <li>
                <Link to="/services/office-furniture" className="footer-link">Office Furniture</Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">About Us</Link>
              </li>
              <li>
                <Link to="/projects" className="footer-link">Projects & Portfolio</Link>
              </li>
              <li>
                <Link to="/process" className="footer-link">Our Process</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Hours (Exact from Section 3) */}
          <div className="footer-col footer-col--contact">
            <h4 className="footer-heading">Contact & Studio</h4>
            
            <address className="footer-address">
              <div className="footer-contact-item">
                <MapPinIcon size={18} className="footer-icon" />
                <div className="footer-contact-text">
                  <span>{businessInfo.address}</span>
                  <a
                    href={businessInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-directions-link"
                  >
                    <span>Get directions</span>
                    <ExternalLinkIcon size={13} />
                  </a>
                </div>
              </div>

              <div className="footer-contact-item">
                <PhoneIcon size={18} className="footer-icon" />
                <div className="footer-contact-text">
                  <div className="footer-label">Main Contact</div>
                  {businessInfo.mainContacts.map((contact, i) => (
                    <a key={i} href={contact.href} className="footer-link footer-link--tel">
                      {contact.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="footer-contact-item">
                <PhoneIcon size={18} className="footer-icon" />
                <div className="footer-contact-text">
                  <div className="footer-label">Service Call</div>
                  <a href={businessInfo.serviceCall.href} className="footer-link footer-link--tel">
                    {businessInfo.serviceCall.display}
                  </a>
                </div>
              </div>

              <div className="footer-contact-item">
                <MailIcon size={18} className="footer-icon" />
                <div className="footer-contact-text">
                  <a href={businessInfo.email.href} className="footer-link">
                    {businessInfo.email.display}
                  </a>
                </div>
              </div>

              <div className="footer-contact-item">
                <ClockIcon size={18} className="footer-icon" />
                <div className="footer-contact-text">
                  <div className="footer-label">Business Hours</div>
                  {businessInfo.businessHours.map((h, i) => (
                    <span key={i} className="footer-hours-row">
                      {h.days}: {h.hours}
                    </span>
                  ))}
                </div>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom__container">
          <p className="footer-copyright">
            {businessInfo.copyright}. All rights reserved.
          </p>
          <div className="footer-bottom__links">
            <Link to="/about" className="footer-sublink">Philosophy</Link>
            <span className="footer-sublink-dot" aria-hidden="true">•</span>
            <Link to="/process" className="footer-sublink">Client Journey</Link>
            <span className="footer-sublink-dot" aria-hidden="true">•</span>
            <span className="footer-sublink-text">Real Interior Photography</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
