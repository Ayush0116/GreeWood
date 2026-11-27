import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { MenuIcon, CloseIcon, ChevronDownIcon, PhoneIcon } from '../../assets/icons';
import Button from '../Button/Button';
import businessInfo from '../../data/business';
import './Navbar.css';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const location = useLocation();

  const isHome = location.pathname === '/';

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route changes
  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsServicesOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className={`navbar-header ${isScrolled || !isHome ? 'navbar-header--solid' : 'navbar-header--transparent'}`}>
      <div className="container navbar-container">
        {/* Brand Wordmark */}
        <Link to="/" className="navbar-logo" aria-label="Greenwood Kitchen Home">
          <span className="navbar-logo__primary">GREENWOOD</span>
          <span className="navbar-logo__secondary">KITCHEN</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-nav" aria-label="Main Navigation">
          <ul className="navbar-nav__list">
            <li>
              <NavLink to="/" end className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}>
                About
              </NavLink>
            </li>

            {/* Services Dropdown */}
            <li className="navbar-dropdown-wrapper" ref={dropdownRef}>
              <button
                type="button"
                className={`navbar-link navbar-dropdown-toggle ${location.pathname.startsWith('/services') ? 'is-active' : ''}`}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDownIcon size={14} className={`navbar-dropdown-chevron ${isServicesOpen ? 'is-rotated' : ''}`} />
              </button>

              {isServicesOpen && (
                <ul className="navbar-dropdown-menu" role="menu">
                  <li role="none">
                    <Link to="/services" className="navbar-dropdown-item" role="menuitem">
                      All Services Overview
                    </Link>
                  </li>
                  <li role="none" className="navbar-dropdown-divider" />
                  <li role="none">
                    <Link to="/services/modular-kitchen" className="navbar-dropdown-item" role="menuitem">
                      Modular Kitchen
                    </Link>
                  </li>
                  <li role="none">
                    <Link to="/services/wardrobes" className="navbar-dropdown-item" role="menuitem">
                      Wardrobes
                    </Link>
                  </li>
                  <li role="none">
                    <Link to="/services/office-furniture" className="navbar-dropdown-item" role="menuitem">
                      Office Furniture
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <NavLink to="/projects" className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}>
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink to="/process" className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}>
                Our Process
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Header Actions */}
        <div className="navbar-actions">
          <Button to="/contact" variant="primary" size="sm" className="navbar-cta-btn">
            Book Consultation
          </Button>

          {/* Mobile Hamburger Toggle */}
          <button
            ref={mobileToggleRef}
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!isMobileMenuOpen}>
        <div className="mobile-drawer__backdrop" onClick={() => setIsMobileMenuOpen(false)} />
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__header">
            <Link to="/" className="navbar-logo" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="navbar-logo__primary">GREENWOOD</span>
              <span className="navbar-logo__secondary">KITCHEN</span>
            </Link>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <CloseIcon size={24} />
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile Navigation">
            <ul className="mobile-drawer__list">
              <li>
                <NavLink to="/" end className="mobile-drawer__link">Home</NavLink>
              </li>
              <li>
                <NavLink to="/about" className="mobile-drawer__link">About Us</NavLink>
              </li>
              <li className="mobile-drawer__group">
                <span className="mobile-drawer__group-title">Services</span>
                <ul className="mobile-drawer__sublist">
                  <li><Link to="/services" className="mobile-drawer__sublink">Overview</Link></li>
                  <li><Link to="/services/modular-kitchen" className="mobile-drawer__sublink">Modular Kitchen</Link></li>
                  <li><Link to="/services/wardrobes" className="mobile-drawer__sublink">Wardrobes</Link></li>
                  <li><Link to="/services/office-furniture" className="mobile-drawer__sublink">Office Furniture</Link></li>
                </ul>
              </li>
              <li>
                <NavLink to="/projects" className="mobile-drawer__link">Projects & Inspiration</NavLink>
              </li>
              <li>
                <NavLink to="/process" className="mobile-drawer__link">Our Process</NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="mobile-drawer__link">Contact Us</NavLink>
              </li>
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <Button to="/contact" variant="primary" size="md" className="mobile-drawer__cta">
              Book a Consultation
            </Button>
            <div className="mobile-drawer__contact">
              <a href={businessInfo.mainContacts[0].href} className="mobile-drawer__tel">
                <PhoneIcon size={16} />
                <span>{businessInfo.mainContacts[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
