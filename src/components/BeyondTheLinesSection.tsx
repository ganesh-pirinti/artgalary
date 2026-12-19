import React, { useEffect, useRef, useState } from 'react';
import { ArtworkItem } from '../data/artwork';

interface BeyondTheLinesSectionProps {
  artworks: ArtworkItem[];
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

const PERSPECTIVES: Array<{
  id: string;
  pillar: string;
  reflection: string;
}> = [
  {
    id: 'work-21-eye-study',
    pillar: 'Emotion',
    reflection: 'Light, shadow, and quiet feeling carried within a single drawn gaze.',
  },
  {
    id: 'work-16-bougainvillea-dress',
    pillar: 'Imagination',
    reflection: 'Pencil linework stepping beyond the page to meet natural petals.',
  },
  {
    id: 'work-19-mandala-study',
    pillar: 'Perception',
    reflection: 'Patience, symmetry, and focus unfolding gradually line by line.',
  },
];

export const BeyondTheLinesSection: React.FC<BeyondTheLinesSectionProps> = ({
  artworks,
  onSelectArtwork,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const curated = PERSPECTIVES.map((entry) => ({
    ...entry,
    artwork: artworks.find((item) => item.id === entry.id),
  })).filter((entry): entry is typeof entry & { artwork: ArtworkItem } => Boolean(entry.artwork));

  return (
    <section
      id="beyond"
      ref={sectionRef}
      className={`exhibition-section exhibition-section--limestone beyond-section ${
        revealed ? 'beyond-section--revealed' : ''
      }`}
      aria-labelledby="beyond-heading"
    >
      <div className="exhibition-container">
        <header className="beyond-header">
          <span className="section-eyebrow">Beyond the Lines</span>
          <h2 id="beyond-heading" className="section-title">
            Every Drawing Holds a Different Perspective.
          </h2>
          <p className="beyond-lead">
            Across graphite, pigment, ink, and natural form, these original drawings
            translate emotion, imagination, and distinct ways of seeing the world.
          </p>
        </header>

        <div className="beyond-grid">
          {curated.map(({ artwork, pillar, reflection }, idx) => (
            <article
              key={artwork.id}
              className="beyond-card"
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <button
                type="button"
                className="beyond-card__btn"
                onClick={() => onSelectArtwork(artwork)}
                aria-label={`Inspect ${artwork.label} — ${pillar}`}
              >
                <div className={`frame-outer frame-outer--${artwork.frame}`}>
                  <div className="frame-liner">
                    <div className="frame-mat">
                      <img
                        src={artwork.thumbSrc}
                        alt={artwork.alt}
                        className="beyond-card__img"
                        loading="lazy"
                        width={artwork.width}
                        height={artwork.height}
                        style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="beyond-card__caption">
                  <div className="beyond-card__meta">
                    <span className="beyond-card__pillar">{pillar}</span>
                    <span className="beyond-card__num">{artwork.label}</span>
                  </div>
                  <p className="beyond-card__text">{reflection}</p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
