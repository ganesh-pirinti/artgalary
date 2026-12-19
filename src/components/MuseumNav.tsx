import React from 'react';

export type NavSection = 'gallery' | 'collection' | 'beyond';

interface MuseumNavProps {
  activeSection: NavSection;
  overHero: boolean;
  scrollProgress: number;
  onNavigate: (id: NavSection) => void;
  onOpenInspect: () => void;
}

export const MuseumNav: React.FC<MuseumNavProps> = ({
  activeSection,
  overHero,
  scrollProgress,
  onNavigate,
  onOpenInspect,
}) => {
  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>
      <nav
        className={`museum-nav ${overHero ? 'museum-nav--over-hero' : 'museum-nav--scrolled'}`}
        aria-label="Exhibition navigation"
      >
        <ul className="museum-nav__links">
          <li>
            <button
              type="button"
              className={`museum-nav__link ${activeSection === 'gallery' ? 'museum-nav__link--active' : ''}`}
              onClick={() => onNavigate('gallery')}
            >
              Gallery
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`museum-nav__link ${activeSection === 'collection' ? 'museum-nav__link--active' : ''}`}
              onClick={() => onNavigate('collection')}
            >
              Collection
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`museum-nav__link ${activeSection === 'beyond' ? 'museum-nav__link--active' : ''}`}
              onClick={() => onNavigate('beyond')}
              aria-label="Beyond the Lines"
            >
              Beyond
            </button>
          </li>
        </ul>

        <button
          type="button"
          className="museum-nav__inspect"
          onClick={onOpenInspect}
        >
          Inspect
        </button>
      </nav>
    </>
  );
};
