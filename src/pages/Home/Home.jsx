import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Lightbox from '../../components/Lightbox/Lightbox';
import Button from '../../components/Button/Button';
import Intro from '../../components/Intro/Intro';
import { ArrowDownIcon, ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from '../../assets/icons';
import businessInfo from '../../data/business';
import services from '../../data/services';
import projects from '../../data/projects';
import processStages from '../../data/process';
import images from '../../assets/images';
import './Home.css';

export const Home = () => {
  usePageMeta(
    'Premium Modular Kitchens, Wardrobes & Office Furniture',
    "Greenwood Kitchen is India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs."
  );

  const [heroRef, heroRevealed] = useReveal({ threshold: 0.1 });
  const [aboutRef, aboutRevealed] = useReveal({ threshold: 0.2 });
  const [servicesRef, servicesRevealed] = useReveal({ threshold: 0.1 });
  const [projectsRef, projectsRevealed] = useReveal({ threshold: 0.1 });
  const [whyRef, whyRevealed] = useReveal({ threshold: 0.2 });
  const [processRef, processRevealed] = useReveal({ threshold: 0.15 });

  // Lightbox state for inspiration gallery
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Horizontal scroll gallery ref
  const galleryScrollRef = React.useRef(null);

  const scrollGallery = (direction) => {
    if (galleryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      galleryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const el = document.getElementById('home-about');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Curated inspiration items for home (honest: representative design inspiration)
  const homeInspirationItems = projects.slice(0, 6);

  return (
    <div className="home-page">
      {/* Brand Intro Animation (plays once per session) */}
      <Intro />

      {/* SECTION A: HERO */}
      <section className="home-hero" aria-label="Introduction">
        <div className="home-hero__media">
          <img
            src={images.hero.luxuryKitchen}
            alt="Warm modern luxury modular kitchen with spacious island and daylight"
            className="home-hero__image"
            fetchPriority="high"
          />
          <div className="home-hero__scrim" />
        </div>

        <div className="container home-hero__container">
          <div ref={heroRef} className={`home-hero__content reveal-fade-up ${heroRevealed ? 'is-revealed' : ''}`}>
            <span className="eyebrow home-hero__eyebrow">Premium Modular Furniture</span>
            <h1 className="home-hero__title">
              Interiors Crafted Around the Way You Live & Work.
            </h1>
            <p className="home-hero__lead">
              A one-stop solution for home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation.
            </p>
            <div className="home-hero__actions">
              <Button to="/projects" variant="primary" size="lg">
                Explore Our Work
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <button
          type="button"
          onClick={scrollToAbout}
          className="home-hero__scroll-cue"
          aria-label="Scroll to About section"
        >
          <span className="home-hero__scroll-text">Explore</span>
          <ArrowDownIcon size={16} />
        </button>
      </section>

      {/* SECTION B: ABOUT GREENWOOD KITCHEN */}
      <section id="home-about" className="home-about" aria-label="About Greenwood Kitchen">
        <div className="container">
          <div ref={aboutRef} className={`home-about__grid reveal-fade-up ${aboutRevealed ? 'is-revealed' : ''}`}>
            {/* Editorial Layered Images */}
            <div className="home-about__visuals">
              <div className="home-about__image-primary">
                <img
                  src={images.kitchen.island}
                  alt="Modern kitchen island with pendant fixtures"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="home-about__image-offset">
                <img
                  src={images.wardrobe.sliding}
                  alt="Minimalist sliding wardrobe in bedroom"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="home-about__badge">
                <span className="home-about__badge-tag">Design Studio</span>
                <span className="home-about__badge-sub">Quality Joinery</span>
              </div>
            </div>

            {/* Brand Narrative */}
            <div className="home-about__text">
              <span className="eyebrow">About Our Brand</span>
              <h2 className="home-about__heading">Build with Greenwood Kitchen</h2>
              <div className="home-about__divider" aria-hidden="true" />

              <p className="home-about__paragraph">
                We are India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation.
              </p>
              <p className="home-about__paragraph">
                From precision modular kitchens engineered for seamless cooking experiences to floor-to-ceiling wardrobe sanctuaries and high-performance corporate workstations, every solution is built around authentic materials and thoughtful functionality.
              </p>

              {/* Client-Provided Statistics (Static per Section 3 confirmation rules) */}
              <div className="home-about__stats">
                {businessInfo.stats.map((stat) => (
                  <div key={stat.id} className="home-about__stat-item">
                    <span className="home-about__stat-num">
                      {stat.value}{stat.suffix}
                    </span>
                    <span className="home-about__stat-label">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="home-about__action">
                <Button to="/about" variant="text" size="md">
                  More about our philosophy
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: FEATURED SERVICES (EXACTLY 3) */}
      <section className="home-services" aria-label="Our Three Core Services">
        <div className="container">
          <SectionHeading
            eyebrow="Specialised Solutions"
            title="The Three Core Pillars of Our Craft"
            description="Focused exclusively on bespoke modular kitchens, custom bedroom wardrobes, and corporate office furniture."
            align="center"
          />

          <div ref={servicesRef} className={`home-services__grid reveal-fade-up ${servicesRevealed ? 'is-revealed' : ''}`}>
            {services.map((service, index) => (
              <Link
                key={service.id}
                to={service.slug}
                className="home-service-card"
                aria-label={`Explore ${service.title}`}
              >
                <div className="home-service-card__media">
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    className="home-service-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="home-service-card__scrim" />
                  <span className="home-service-card__num">0{index + 1}</span>
                </div>

                <div className="home-service-card__body">
                  <h3 className="home-service-card__title">{service.title}</h3>
                  <p className="home-service-card__desc">{service.shortDescription}</p>
                  
                  <div className="home-service-card__cta">
                    <span className="home-service-card__link-text">Explore {service.title}</span>
                    <ArrowRightIcon size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: FEATURED PROJECTS / DESIGN INSPIRATION */}
      <section className="home-inspiration" aria-label="Design Inspiration Gallery">
        <div className="container">
          <div className="home-inspiration__header">
            <div>
              <span className="eyebrow">Design Inspiration</span>
              <h2 className="home-inspiration__title">Spaces We Love to Create</h2>
              <p className="home-inspiration__note">
                Representative imagery for design inspiration. Completed project photography will be added as installations conclude.
              </p>
            </div>

            <div className="home-inspiration__controls">
              <button
                type="button"
                className="home-inspiration__arrow"
                onClick={() => scrollGallery('left')}
                aria-label="Scroll inspiration items left"
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                type="button"
                className="home-inspiration__arrow"
                onClick={() => scrollGallery('right')}
                aria-label="Scroll inspiration items right"
              >
                <ChevronRightIcon size={20} />
              </button>
            </div>
          </div>

          {/* Horizontal Gallery with Scroll Snap */}
          <div
            ref={(node) => {
              galleryScrollRef.current = node;
              projectsRef.current = node;
            }}
            className={`home-inspiration__track reveal-fade-up ${projectsRevealed ? 'is-revealed' : ''}`}
            tabIndex={0}
            role="region"
            aria-label="Scrollable inspiration gallery"
          >
            {homeInspirationItems.map((item, index) => (
              <div
                key={item.id}
                className="home-inspiration__card"
                onClick={() => setLightboxIndex(index)}
                onKeyDown={(e) => { if (e.key === 'Enter') setLightboxIndex(index); }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
              >
                <div className="home-inspiration__media">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="home-inspiration__tag">{item.category}</span>
                </div>
                <div className="home-inspiration__details">
                  <h3 className="home-inspiration__item-title">{item.title}</h3>
                  <p className="home-inspiration__item-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="home-inspiration__footer">
            <Button to="/projects" variant="secondary" size="md">
              View Full Portfolio & Inspiration Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION E: WHY CHOOSE GREENWOOD KITCHEN */}
      <section className="home-why" aria-label="Why Choose Greenwood Kitchen">
        <div className="container">
          <div ref={whyRef} className={`home-why__grid reveal-fade-up ${whyRevealed ? 'is-revealed' : ''}`}>
            <div className="home-why__text-col">
              <span className="eyebrow">The Greenwood Difference</span>
              <h2 className="home-why__title">Built Around Your Space & Everyday Living</h2>
              <p className="home-why__lead">
                We believe modular interiors should achieve an effortless balance between structural durability, generous storage, and timeless architectural grace.
              </p>

              <div className="home-why__points">
                <div className="home-why__point">
                  <div className="home-why__point-marker">01</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">One-Stop Solution for Home & Office</h3>
                    <p className="home-why__point-desc">
                      A cohesive design vocabulary spanning culinary kitchens, bedroom storage, and corporate office furniture under a single reliable manufacturer.
                    </p>
                  </div>
                </div>

                <div className="home-why__point">
                  <div className="home-why__point-marker">02</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">Thoughtful Ergonomic Planning</h3>
                    <p className="home-why__point-desc">
                      Every drawer depth, counter height, and shelf spacing is tailored to your physical posture, storage items, and daily movement.
                    </p>
                  </div>
                </div>

                <div className="home-why__point">
                  <div className="home-why__point-marker">03</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">Authentic Materials & Finishes</h3>
                    <p className="home-why__point-desc">
                      Warm veneers, scratch-resistant laminates, engineered quartz, and soft-closing hardware built for lifelong daily endurance.
                    </p>
                  </div>
                </div>

                <div className="home-why__point">
                  <div className="home-why__point-marker">04</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">Setting Trends Through Innovation</h3>
                    <p className="home-why__point-desc">
                      Continual evolution in modular joinery techniques, integrated ambient LED channels, and contemporary aesthetic profiles.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="home-why__visual-col">
              <div className="home-why__image-wrap">
                <img
                  src={images.kitchen.countertop}
                  alt="Finely finished modular kitchen countertop and cabinetry"
                  loading="lazy"
                  decoding="async"
                />
                <div className="home-why__callout">
                  <span className="home-why__callout-title">Precision Joinery</span>
                  <span className="home-why__callout-desc">Clean alignment & durable edges</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F: PROCESS PREVIEW */}
      <section className="home-process" aria-label="Our Process Preview">
        <div className="container">
          <SectionHeading
            eyebrow="How We Work"
            title="A Structured, Transparent Journey"
            description="From initial spatial consultation to precision manufacturing and pristine handover."
            align="left"
          />

          <div ref={processRef} className={`home-process__timeline reveal-fade-up ${processRevealed ? 'is-revealed' : ''}`}>
            {processStages.map((stage) => (
              <div key={stage.step} className="home-process__step">
                <span className="home-process__step-num">{stage.step}</span>
                <h3 className="home-process__step-title">{stage.title}</h3>
                <p className="home-process__step-desc">{stage.description}</p>
              </div>
            ))}
          </div>

          <div className="home-process__action">
            <Button to="/process" variant="secondary" size="md">
              See the full 6-stage journey
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION G: CONSULTATION CTA BAND */}
      <EnquiryCTA />

      {/* Lightbox for Inspiration items */}
      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        items={homeInspirationItems}
        currentIndex={lightboxIndex || 0}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default Home;
