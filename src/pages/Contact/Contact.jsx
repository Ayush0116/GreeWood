import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import Button from '../../components/Button/Button';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, ExternalLinkIcon, CheckIcon } from '../../assets/icons';
import businessInfo from '../../data/business';
import images from '../../assets/images';
import './Contact.css';

export const Contact = () => {
  usePageMeta(
    'Contact Us',
    'Get in touch with Greenwood Kitchen. Call our main contact, visit our studio in Bilaspur, or send an enquiry for modular kitchens, wardrobes, and office furniture.'
  );

  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');

  const [contactRef, contactRevealed] = useReveal({ threshold: 0.1 });

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: 'Modular Kitchen',
    message: '',
    honeypot: '' // spam protection
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success' | 'unconfigured' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  // Pre-select service from URL query parameter
  useEffect(() => {
    if (serviceParam) {
      if (serviceParam === 'modular-kitchen' || serviceParam === 'kitchen') {
        setFormData((prev) => ({ ...prev, service: 'Modular Kitchen' }));
      } else if (serviceParam === 'wardrobes' || serviceParam === 'wardrobe') {
        setFormData((prev) => ({ ...prev, service: 'Wardrobes' }));
      } else if (serviceParam === 'office-furniture' || serviceParam === 'office') {
        setFormData((prev) => ({ ...prev, service: 'Office Furniture' }));
      }
    }
  }, [serviceParam]);

  // Validation function
  const validateField = (name, value) => {
    let error = '';

    if (name === 'fullName') {
      const trimmed = value.trim();
      if (!trimmed) {
        error = 'Full name is required.';
      } else if (trimmed.length < 2 || trimmed.length > 80) {
        error = 'Full name must be between 2 and 80 characters.';
      } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
        error = 'Please enter a valid name using letters and spaces.';
      }
    }

    if (name === 'phone') {
      const cleanPhone = value.replace(/[\s-]/g, '');
      // Accepts Indian mobile format: 10 digits starting 6-9, optionally prefixed by +91, 91 or 0
      const indianPhoneRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
      if (!value.trim()) {
        error = 'Phone number is required for consultation coordination.';
      } else if (!indianPhoneRegex.test(cleanPhone)) {
        error = 'Please enter a valid 10-digit Indian phone number (starting 6–9).';
      }
    }

    if (name === 'email') {
      if (value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) {
          error = 'Please enter a valid email address.';
        }
      }
    }

    if (name === 'service') {
      if (!value) {
        error = 'Please select a service interested in.';
      }
    }

    if (name === 'message') {
      const len = value.trim().length;
      if (!value.trim()) {
        error = 'Message is required.';
      } else if (len < 10) {
        error = `Please write at least 10 characters (currently ${len}).`;
      } else if (len > 1000) {
        error = `Message exceeds 1000 characters limit (currently ${len}).`;
      }
    }

    return error;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (formData.honeypot) {
      console.warn('Bot detected via honeypot.');
      return;
    }

    // Validate all fields
    const formErrors = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
      email: validateField('email', formData.email),
      service: validateField('service', formData.service),
      message: validateField('message', formData.message)
    };

    setErrors(formErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      service: true,
      message: true
    });

    const hasErrors = Object.values(formErrors).some((err) => Boolean(err));

    if (hasErrors) {
      const firstInvalidField = Object.keys(formErrors).find((key) => formErrors[key]);
      const fieldEl = document.getElementById(`field-${firstInvalidField}`);
      fieldEl?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);
    setStatusMessage('');

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

    if (!endpoint) {
      // TRUTHFUL BEHAVIOUR WHEN ENDPOINT IS NOT CONFIGURED:
      // Never pretend to submit. Show honest notification with mailto fallback button.
      setIsSubmitting(false);
      setSubmissionStatus('unconfigured');
      setStatusMessage(
        "Online enquiries aren't connected yet. Please call us directly on +91 93017 45557 or email support@greenwoodkitchen.in — or send your pre-filled enquiry via email using the button below."
      );
      return;
    }

    // ENDPOINT IS CONFIGURED: Post JSON
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: formData.service,
          message: formData.message.trim(),
          submittedAt: new Date().toISOString()
        })
      });

      if (response.ok) {
        setSubmissionStatus('success');
        setStatusMessage(
          'Thank you. Your enquiry has been received. Our team will review your requirements and reach out via phone.'
        );
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          service: 'Modular Kitchen',
          message: '',
          honeypot: ''
        });
        setTouched({});
        setErrors({});
      } else {
        throw new Error(`Server returned status ${response.status}`);
      }
    } catch (_err) {
      setSubmissionStatus('error');
      setStatusMessage(
        'We were unable to deliver your message due to a connection issue. Please contact us directly by phone or email below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-filled mailto URL for truthful unconfigured state
  const mailtoSubject = encodeURIComponent(`Consultation Enquiry: ${formData.service} - ${formData.fullName}`);
  const mailtoBody = encodeURIComponent(
    `Hello Greenwood Kitchen Team,\n\nName: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email || 'N/A'}\nService: ${formData.service}\n\nMessage:\n${formData.message}\n`
  );
  const mailtoLink = `mailto:${businessInfo.email.display}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div className="contact-page">
      <PageHero
        title="Contact Our Studio"
        eyebrow="Consultation & Enquiries"
        description="Discuss your upcoming home or commercial project with our modular furniture designers. We are here to guide your layout planning."
        breadcrumbs={[{ label: 'Contact Us' }]}
        image={images.office.reception}
        alt="Greenwood Kitchen studio reception and meeting space"
      />

      <section className="contact-section">
        <div className="container">
          <div ref={contactRef} className={`contact-grid reveal-fade-up ${contactRevealed ? 'is-revealed' : ''}`}>
            {/* INFORMATION PANEL (EXACT DETAILS FROM SECTION 3) */}
            <div className="contact-info-panel">
              <span className="eyebrow">Studio & Contacts</span>
              <h2 className="contact-info-panel__title">Let's Discuss Your Space</h2>
              <p className="contact-info-panel__lead">
                Visit our showroom in Bilaspur or call our technical representatives directly to discuss material options, measurements, and layouts.
              </p>

              <div className="contact-details-list">
                {/* Address */}
                <div className="contact-detail-row">
                  <MapPinIcon size={20} className="contact-detail-icon" />
                  <div className="contact-detail-content">
                    <span className="contact-detail-label">Studio Address</span>
                    <p className="contact-detail-val">{businessInfo.address}</p>
                    <a
                      href={businessInfo.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-map-link"
                    >
                      <span>Get directions on Google Maps</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                </div>

                {/* Main Contacts */}
                <div className="contact-detail-row">
                  <PhoneIcon size={20} className="contact-detail-icon" />
                  <div className="contact-detail-content">
                    <span className="contact-detail-label">Main Contact</span>
                    {businessInfo.mainContacts.map((c, i) => (
                      <a key={i} href={c.href} className="contact-link contact-link--tel">
                        {c.display}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Service Call */}
                <div className="contact-detail-row">
                  <PhoneIcon size={20} className="contact-detail-icon" />
                  <div className="contact-detail-content">
                    <span className="contact-detail-label">Service Call</span>
                    <a href={businessInfo.serviceCall.href} className="contact-link contact-link--tel">
                      {businessInfo.serviceCall.display}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-detail-row">
                  <MailIcon size={20} className="contact-detail-icon" />
                  <div className="contact-detail-content">
                    <span className="contact-detail-label">Direct Email</span>
                    <a href={businessInfo.email.href} className="contact-link">
                      {businessInfo.email.display}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="contact-detail-row">
                  <ClockIcon size={20} className="contact-detail-icon" />
                  <div className="contact-detail-content">
                    <span className="contact-detail-label">Business Hours</span>
                    {businessInfo.businessHours.map((h, i) => (
                      <span key={i} className="contact-hours-text">
                        {h.days}: {h.hours}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ENQUIRY FORM */}
            <div className="contact-form-panel">
              <span className="eyebrow">Project Consultation Form</span>
              <h2 className="contact-form-panel__title">Send an Enquiry</h2>
              <p className="contact-form-panel__subtitle">
                Fill out the details below. We typically review requirements and respond within one business day.
              </p>

              {/* Status Announcements (aria-live) */}
              <div aria-live="polite" className="contact-status-region">
                {submissionStatus === 'success' && (
                  <div className="contact-alert contact-alert--success" role="status">
                    <CheckIcon size={20} />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {submissionStatus === 'unconfigured' && (
                  <div className="contact-alert contact-alert--notice" role="status">
                    <p>{statusMessage}</p>
                    <a href={mailtoLink} className="contact-mailto-fallback-btn">
                      Send via your email app &rarr;
                    </a>
                  </div>
                )}

                {submissionStatus === 'error' && (
                  <div className="contact-alert contact-alert--error" role="alert">
                    <p>{statusMessage}</p>
                    <a href={businessInfo.mainContacts[0].href} className="contact-error-tel">
                      Call {businessInfo.mainContacts[0].display}
                    </a>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="contact-form">
                {/* Honeypot field (hidden from screen reader & users) */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="field-honeypot">Leave this empty</label>
                  <input
                    id="field-honeypot"
                    type="text"
                    name="honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />
                </div>

                {/* Full Name */}
                <div className="form-group">
                  <label htmlFor="field-fullName" className="form-label">
                    Full Name <span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="field-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    className={`form-input ${errors.fullName && touched.fullName ? 'is-invalid' : ''}`}
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName && touched.fullName)}
                    aria-describedby={errors.fullName && touched.fullName ? 'err-fullName' : undefined}
                    placeholder="e.g. Ramesh Sharma"
                  />
                  {errors.fullName && touched.fullName && (
                    <span id="err-fullName" className="form-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                {/* Phone Number */}
                <div className="form-group">
                  <label htmlFor="field-phone" className="form-label">
                    Phone Number (10 digits) <span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={`form-input ${errors.phone && touched.phone ? 'is-invalid' : ''}`}
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone && touched.phone)}
                    aria-describedby={errors.phone && touched.phone ? 'err-phone' : undefined}
                    placeholder="e.g. 93017 45557"
                  />
                  {errors.phone && touched.phone && (
                    <span id="err-phone" className="form-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div className="form-group">
                  <label htmlFor="field-email" className="form-label">
                    Email Address <span className="form-optional">(Optional)</span>
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={`form-input ${errors.email && touched.email ? 'is-invalid' : ''}`}
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email && touched.email)}
                    aria-describedby={errors.email && touched.email ? 'err-email' : undefined}
                    placeholder="e.g. ramesh@example.com"
                  />
                  {errors.email && touched.email && (
                    <span id="err-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Service Interested In */}
                <div className="form-group">
                  <label htmlFor="field-service" className="form-label">
                    Service Interested In <span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="field-service"
                    name="service"
                    className={`form-select ${errors.service && touched.service ? 'is-invalid' : ''}`}
                    value={formData.service}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                  >
                    <option value="Modular Kitchen">Modular Kitchen</option>
                    <option value="Wardrobes">Wardrobes</option>
                    <option value="Office Furniture">Office Furniture</option>
                    <option value="Not sure yet">Not sure yet / General Enquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div className="form-group">
                  <div className="form-label-row">
                    <label htmlFor="field-message" className="form-label">
                      Tell us about your space & requirements <span className="form-required" aria-hidden="true">*</span>
                    </label>
                    <span className="form-char-count">
                      {formData.message.length} / 1000
                    </span>
                  </div>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={4}
                    className={`form-textarea ${errors.message && touched.message ? 'is-invalid' : ''}`}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={Boolean(errors.message && touched.message)}
                    aria-describedby={errors.message && touched.message ? 'err-message' : undefined}
                    placeholder="Please mention your room type, approx layout/dimensions, or any specific finish preferences..."
                  />
                  {errors.message && touched.message && (
                    <span id="err-message" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Action */}
                <div className="form-actions">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="contact-submit-btn"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Submit Consultation Request'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
