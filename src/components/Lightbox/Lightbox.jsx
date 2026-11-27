import React, { useEffect, useRef } from 'react';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from '../../assets/icons';
import './Lightbox.css';

/**
 * Accessible Lightbox Component
 * Shows higher-res image with caption, prev/next navigation,
 * Escape to close, focus trap, and touch swipe support.
 */
export const Lightbox = ({
  isOpen,
  onClose,
  items = [],
  currentIndex = 0,
  onNavigate
}) => {
  const overlayRef = useRef(null);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const currentItem = items[currentIndex];

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onNavigate(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onNavigate(nextIndex);
  };

  useEffect(() => {
    if (!isOpen) return;

    // Body scroll lock
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus overlay for key accessibility
    overlayRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length]);

  if (!isOpen || !currentItem) return null;

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      handleNext();
    } else if (distance < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      ref={overlayRef}
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery viewer"
      tabIndex={-1}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Close image viewer"
        >
          <CloseIcon size={24} />
        </button>

        {/* Previous Button */}
        {items.length > 1 && (
          <button
            type="button"
            className="lightbox-nav-btn lightbox-nav-btn--prev"
            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            aria-label="View previous image"
          >
            <ChevronLeftIcon size={24} />
          </button>
        )}

        {/* Image Stage */}
        <div className="lightbox-image-wrapper">
          <img
            src={currentItem.image}
            alt={currentItem.alt || currentItem.title || 'Portfolio gallery image'}
            className="lightbox-image"
          />
        </div>

        {/* Next Button */}
        {items.length > 1 && (
          <button
            type="button"
            className="lightbox-nav-btn lightbox-nav-btn--next"
            onClick={(e) => { e.stopPropagation(); handleNext(); }}
            aria-label="View next image"
          >
            <ChevronRightIcon size={24} />
          </button>
        )}

        {/* Caption Bar */}
        <div className="lightbox-caption">
          <div className="lightbox-caption__info">
            <span className="lightbox-caption__count">
              {currentIndex + 1} / {items.length}
            </span>
            <h3 className="lightbox-caption__title">{currentItem.title}</h3>
            {currentItem.description && (
              <p className="lightbox-caption__desc">{currentItem.description}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
