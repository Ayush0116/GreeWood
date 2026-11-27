import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../../assets/icons';
import './Button.css';

/**
 * Button Component
 * Renders a React Router Link (for internal routes), an <a> (for external, tel, mailto),
 * or a <button> (for form/actions).
 * Variants: 'primary' | 'secondary' | 'text'
 */
export const Button = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  target,
  rel,
  ariaLabel,
  icon = true,
  ...rest
}) => {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  const content = (
    <>
      <span className="btn__text">{children}</span>
      {variant === 'text' && icon && (
        <span className="btn__arrow" aria-hidden="true">
          <ArrowRightIcon size={16} />
        </span>
      )}
      {(variant === 'primary' || variant === 'secondary') && (
        <span className="btn__ripple" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        aria-label={ariaLabel}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...rest}
    >
      {content}
    </button>
  );
};

export default Button;
