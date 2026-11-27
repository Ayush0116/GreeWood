import React from 'react';
import Button from '../Button/Button';
import { PhoneIcon } from '../../assets/icons';
import businessInfo from '../../data/business';
import './EnquiryCTA.css';

/**
 * EnquiryCTA Component
 * Shared consultation call-to-action band.
 * Accepts optional serviceSlug to pre-select service on contact form.
 */
export const EnquiryCTA = ({
  title = 'Ready to Shape Your Living or Workspace?',
  subtitle = 'Schedule a personal consultation to discuss layouts, storage plans, and bespoke modular finishes tailored to your interior.',
  serviceSlug = ''
}) => {
  const contactLink = serviceSlug ? `/contact?service=${serviceSlug}` : '/contact';
  const mainPhone = businessInfo.mainContacts[0];

  return (
    <section className="enquiry-cta">
      <div className="container enquiry-cta__container">
        <div className="enquiry-cta__card">
          <div className="enquiry-cta__content">
            <span className="eyebrow">Consultation & Planning</span>
            <h2 className="enquiry-cta__title">{title}</h2>
            <p className="enquiry-cta__subtitle">{subtitle}</p>
          </div>

          <div className="enquiry-cta__actions">
            <Button to={contactLink} variant="primary" size="lg">
              Book a Consultation
            </Button>
            
            <a href={mainPhone.href} className="enquiry-cta__phone">
              <span className="enquiry-cta__phone-icon">
                <PhoneIcon size={18} />
              </span>
              <span className="enquiry-cta__phone-details">
                <span className="enquiry-cta__phone-label">Or call us directly</span>
                <span className="enquiry-cta__phone-num">{mainPhone.display}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryCTA;
