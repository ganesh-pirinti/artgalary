import React, { useCallback, useEffect, useState } from 'react';
import { ArtworkItem, EXHIBITION_ARTWORKS, RoomId } from './data/artwork';
import { MuseumNav, NavSection } from './components/MuseumNav';
import { Gallery3DStage } from './components/Gallery3DStage';
import { CollectionSection } from './components/CollectionSection';
import { BeyondTheLinesSection } from './components/BeyondTheLinesSection';
import { CloseUpViewer } from './components/CloseUpViewer';

export const App: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [collectionFilter, setCollectionFilter] = useState<'all' | RoomId>('all');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [overHero, setOverHero] = useState(true);
  const [activeSection, setActiveSection] = useState<NavSection>('gallery');
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(p);

      const galleryEl = document.getElementById('gallery');
      const collectionEl = document.getElementById('collection');
      const beyondEl = document.getElementById('beyond');
      const threshold = window.innerHeight * 0.35;

      if (galleryEl) {
        setOverHero(galleryEl.getBoundingClientRect().bottom > 72);
      } else if (collectionEl) {
        setOverHero(collectionEl.getBoundingClientRect().top > 72);
      }

      if (beyondEl && beyondEl.getBoundingClientRect().top <= threshold) {
        setActiveSection('beyond');
      } else if (
        collectionEl &&
        collectionEl.getBoundingClientRect().top <= threshold
      ) {
        setActiveSection('collection');
      } else {
        setActiveSection('gallery');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback(
    (id: NavSection) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion]
  );

  const handleSelectArtwork = useCallback((artwork: ArtworkItem) => {
    const idx = EXHIBITION_ARTWORKS.findIndex((item) => item.id === artwork.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
  }, []);

  return (
    <>
      <MuseumNav
        activeSection={activeSection}
        overHero={overHero}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
        onOpenInspect={() => setSelectedIndex(0)}
      />

      <main>
        <Gallery3DStage
          artworks={EXHIBITION_ARTWORKS}
          reducedMotion={reducedMotion}
          onSelectArtwork={handleSelectArtwork}
          onOpenCollection={() => handleNavigate('collection')}
        />

        <CollectionSection
          artworks={EXHIBITION_ARTWORKS}
          onSelectArtwork={handleSelectArtwork}
          activeFilter={collectionFilter}
          onChangeFilter={setCollectionFilter}
        />

        <BeyondTheLinesSection
          artworks={EXHIBITION_ARTWORKS}
          onSelectArtwork={handleSelectArtwork}
        />
      </main>

      <footer className="museum-footer">
        <span className="museum-footer__note">
          Five-Room Digital Exhibition · {EXHIBITION_ARTWORKS.length} Original Works ·
          Original Proportions Preserved
        </span>
        <button
          type="button"
          className="btn-return-top"
          onClick={() => handleNavigate('gallery')}
        >
          Return to Entrance ↑
        </button>
      </footer>

      <CloseUpViewer
        artworks={EXHIBITION_ARTWORKS}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </>
  );
};

export default App;
