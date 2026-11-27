import React from 'react';
import { Link } from 'react-router-dom';
import './PageHero.css';

/**
 * PageHero Component
 * Shared inner-page hero banner.
 * Uses real photography with an elegant light architectural panel treatment
 * and accessible breadcrumbs.
 */
export const PageHero = ({
  title,
  eyebrow,
  description,
  breadcrumbs = [],
  image,
  alt = ''
}) => {
  return (
    <section className="page-hero">
      {/* Background Image Container */}
      <div className="page-hero__bg">
        <img
          src={image}
          alt={alt}
          className="page-hero__img"
          fetchPriority="high"
        />
        <div className="page-hero__scrim" />
      </div>

      <div className="container page-hero__container">
        {/* Overlapping Light Content Panel */}
        <div className="page-hero__panel">
          {/* Breadcrumb Navigation */}
          {breadcrumbs.length > 0 && (
            <nav className="page-hero__breadcrumb" aria-label="Breadcrumbs">
              <ol className="page-hero__breadcrumb-list">
                <li className="page-hero__breadcrumb-item">
                  <Link to="/" className="page-hero__breadcrumb-link">Home</Link>
                </li>
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <li key={idx} className="page-hero__breadcrumb-item">
                      <span className="page-hero__breadcrumb-sep" aria-hidden="true">/</span>
                      {isLast ? (
                        <span className="page-hero__breadcrumb-current" aria-current="page">
                          {crumb.label}
                        </span>
                      ) : (
                        <Link to={crumb.to} className="page-hero__breadcrumb-link">
                          {crumb.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="page-hero__title">{title}</h1>
          {description && <p className="page-hero__description">{description}</p>}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
