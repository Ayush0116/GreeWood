import React, { useState } from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Lightbox from '../../components/Lightbox/Lightbox';
import services from '../../data/services';
import './Wardrobe.css';

export const Wardrobe = () => {
  usePageMeta(
    'Bespoke Wardrobes',
    'Custom modular wardrobes by Greenwood Kitchen. Sliding, hinged, walk-in dressing suites, and floor-to-ceiling built-ins tailored to your lifestyle.'
  );

  const wardrobeData = services.find((s) => s.id === 'wardrobes');

  const [layoutsRef, layoutsRevealed] = useReveal({ threshold: 0.1 });
  const [considerationsRef, considerationsRevealed] = useReveal({ threshold: 0.1 });
  const [galleryRef, galleryRevealed] = useReveal({ threshold: 0.1 });

  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div className="service-detail-page wardrobe-page">
      <PageHero
        title="Custom Wardrobes & Dressing"
        eyebrow="Architectural Storage"
        description="Bespoke bedroom wardrobes and walk-in dressing sanctuaries designed to organize garments, accessories, and daily essentials with effortless elegance."
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: 'Wardrobes' }
        ]}
        image={wardrobeData.heroImage}
        alt={wardrobeData.heroAlt}
      />

      {/* INTRO */}
      <section className="service-detail-intro">
        <div className="container">
          <div className="service-detail-intro__wrapper">
            <span className="eyebrow">Personal Dressing Sanctuaries</span>
            <h2 className="service-detail-intro__title">
              Crafted Around Your Wardrobe Habits & Bedroom Proportions
            </h2>
            <p className="service-detail-intro__p">
              We design modular wardrobes from the inside out. By analyzing how you organize formal attire, everyday casuals, jewellery, and seasonal linens, we configure tailored hanging rails, felt-lined accessory pull-outs, and top loft storage flush with your ceiling.
            </p>
          </div>
        </div>
      </section>

      {/* WARDROBE STYLES */}
      <section className="service-detail-layouts">
        <div className="container">
          <SectionHeading
            eyebrow="Configurations"
            title="Wardrobe Styles to Fit Any Room"
            description="From space-conscious sliding tracks to luxurious walk-in dressing rooms and floor-to-ceiling fitted storage."
            align="left"
          />

          <div ref={layoutsRef} className={`service-detail-layouts__grid reveal-fade-up ${layoutsRevealed ? 'is-revealed' : ''}`}>
            {wardrobeData.layouts.map((layout, idx) => (
              <div key={idx} className="layout-card">
                <div className="layout-card__media">
                  <img src={layout.image} alt={layout.alt} loading="lazy" />
                  <span className="layout-card__tag">Style 0{idx + 1}</span>
                </div>
                <div className="layout-card__body">
                  <h3 className="layout-card__title">{layout.name}</h3>
                  <p className="layout-card__desc">{layout.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN CONSIDERATIONS */}
      <section className="service-detail-considerations">
        <div className="container">
          <SectionHeading
            eyebrow="Organisation & Finishes"
            title="Inside the Wardrobe: Tailored Organisation"
            description="Custom details that bring calmness and clarity to your personal dressing routine."
            align="center"
          />

          <div ref={considerationsRef} className={`considerations-grid reveal-fade-up ${considerationsRevealed ? 'is-revealed' : ''}`}>
            {wardrobeData.designConsiderations.map((item, idx) => (
              <div key={idx} className="consideration-card">
                <span className="consideration-card__num">0{idx + 1}</span>
                <h3 className="consideration-card__title">{item.title}</h3>
                <p className="consideration-card__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="service-detail-gallery">
        <div className="container">
          <SectionHeading
            eyebrow="Design Inspiration"
            title="Wardrobe Details & Finishes"
            description="Representative design inspiration featuring internal dividers, sliding profiles, and bedroom integrations."
            align="left"
          />

          <div ref={galleryRef} className={`gallery-grid reveal-fade-up ${galleryRevealed ? 'is-revealed' : ''}`}>
            {wardrobeData.gallery.map((item, idx) => (
              <div
                key={idx}
                className="gallery-item"
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => { if (e.key === 'Enter') setLightboxIndex(idx); }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
              >
                <div className="gallery-item__media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <div className="gallery-item__overlay">
                    <span className="gallery-item__zoom-cue">View Detail</span>
                  </div>
                </div>
                <div className="gallery-item__caption">
                  <h3 className="gallery-item__title">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCTA
        title="Ready to Craft Your Custom Wardrobe?"
        subtitle="Schedule a consultation with our wardrobe design consultants to plan internal compartments and explore finish textures."
        serviceSlug="wardrobes"
      />

      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        items={wardrobeData.gallery}
        currentIndex={lightboxIndex || 0}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default Wardrobe;
