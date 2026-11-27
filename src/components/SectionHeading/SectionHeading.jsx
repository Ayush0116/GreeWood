import React from 'react';
import './SectionHeading.css';

/**
 * SectionHeading Component
 * Shared eyebrow + heading + intro text pattern with refined hairline rules.
 */
export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className = ''
}) => {
  return (
    <div className={`section-heading section-heading--${align} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__desc">{description}</p>}
      <div className="section-heading__divider" aria-hidden="true" />
    </div>
  );
};

export default SectionHeading;
