import React from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Button from '../../components/Button/Button';
import services from '../../data/services';
import images from '../../assets/images';
import './Services.css';

export const Services = () => {
  usePageMeta(
    'Services Overview',
    'Explore our three core modular furniture specialisations: Modular Kitchens, Wardrobes, and Office Furniture.'
  );

  const [introRef, introRevealed] = useReveal({ threshold: 0.1 });
  const [listRef, listRevealed] = useReveal({ threshold: 0.1 });

  return (
    <div className="services-page">
      <PageHero
        title="Our Core Modular Services"
        eyebrow="Precision Joinery & Interiors"
        description="A one-stop solution for your home and office needs. We focus our manufacturing capabilities exclusively on three core disciplines."
        breadcrumbs={[{ label: 'Services' }]}
        image={images.hero.luxuryKitchen}
        alt="Panoramic view of custom modular kitchen and interior joinery"
      />

      {/* INTRODUCTION */}
      <section className="services-intro">
        <div className="container">
          <div ref={introRef} className={`services-intro__box reveal-fade-up ${introRevealed ? 'is-revealed' : ''}`}>
            <SectionHeading
              eyebrow="Focused Craftsmanship"
              title="Tailored Furniture Built for Enduring Quality"
              description="Rather than offering generic off-the-shelf catalog products, Greenwood Kitchen engineers tailored modular installations designed to optimize spatial efficiency, daily ergonomics, and aesthetic refinement."
              align="center"
            />
          </div>
        </div>
      </section>

      {/* 3 LARGE ALTERNATING SERVICE SECTIONS */}
      <section className="services-list">
        <div className="container">
          <div ref={listRef} className={`services-list__container reveal-fade-up ${listRevealed ? 'is-revealed' : ''}`}>
            {services.map((service, index) => {
              const isEven = index % 2 === 1;
              return (
                <article
                  key={service.id}
                  className={`service-feature ${isEven ? 'service-feature--reversed' : ''}`}
                  id={service.id}
                >
                  <div className="service-feature__visual">
                    <img
                      src={service.heroImage}
                      alt={service.heroAlt}
                      className="service-feature__img"
                      loading="lazy"
                    />
                    <div className="service-feature__badge">
                      <span>0{index + 1}</span>
                    </div>
                  </div>

                  <div className="service-feature__content">
                    <span className="eyebrow">Service Discipline 0{index + 1}</span>
                    <h2 className="service-feature__title">{service.title}</h2>
                    <p className="service-feature__desc">{service.shortDescription}</p>

                    <h3 className="service-feature__subheading">Design & Engineering Highlights</h3>
                    <ul className="service-feature__highlights">
                      {service.highlights.map((highlight, idx) => (
                        <li key={idx} className="service-feature__highlight-item">
                          <span className="service-feature__bullet" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="service-feature__actions">
                      <Button to={service.slug} variant="primary" size="md">
                        Explore Layouts & Gallery
                      </Button>
                      <Button to={`/contact?service=${service.id}`} variant="text" size="md">
                        Enquire for this service
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* PROCESS LINK BANNER */}
          <div className="services-process-link">
            <div className="services-process-link__card">
              <div className="services-process-link__text">
                <span className="eyebrow">The Execution Journey</span>
                <h3 className="services-process-link__title">Curious How We Deliver Your Project?</h3>
                <p className="services-process-link__desc">
                  Learn about our six-stage collaborative process from first on-site consultation to precision manufacturing and handover.
                </p>
              </div>
              <Button to="/process" variant="secondary" size="md">
                View Our Process Journey
              </Button>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </div>
  );
};

export default Services;
