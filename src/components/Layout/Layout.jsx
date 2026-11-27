import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import ScrollToTop from '../ScrollToTop/ScrollToTop';

/**
 * Layout Component
 * Wraps Navbar, accessible skip-link, main content with Outlet, and Footer.
 */
export const Layout = () => {
  return (
    <>
      <ScrollToTop />
      
      {/* Accessible skip link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Layout;
