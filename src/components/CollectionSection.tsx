import React, { useMemo, useState } from 'react';
import { ArtworkItem, MUSEUM_ROOMS, RoomId } from '../data/artwork';

interface CollectionSectionProps {
  artworks: ArtworkItem[];
  onSelectArtwork: (artwork: ArtworkItem) => void;
  activeFilter?: 'all' | RoomId;
  onChangeFilter?: (filter: 'all' | RoomId) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  artworks,
  onSelectArtwork,
  activeFilter: externalFilter,
  onChangeFilter,
}) => {
  const [localFilter, setLocalFilter] = useState<'all' | RoomId>('all');
  const filter = externalFilter ?? localFilter;
  const setFilter = onChangeFilter ?? setLocalFilter;

  const filtered = useMemo(() => {
    if (filter === 'all') return artworks;
    return artworks.filter((item) => item.room === filter);
  }, [artworks, filter]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: artworks.length };
    for (const room of MUSEUM_ROOMS) {
      map[room.id] = artworks.filter((a) => a.room === room.id).length;
    }
    return map;
  }, [artworks]);

  const activeRoomDef =
    filter === 'all' ? null : MUSEUM_ROOMS.find((r) => r.id === filter) ?? null;

  return (
    <section
      id="collection"
      className="exhibition-section"
      aria-labelledby="collection-heading"
    >
      <div className="exhibition-container">
        <header className="section-header">
          <span className="section-eyebrow">Curated Inventory · {artworks.length} Distinct Works</span>
          <h2 id="collection-heading" className="section-title">
            The Collection
          </h2>
          <p className="section-lead">
            Every artwork is presented in its authentic proportions inside a frame finish
            selected for its medium and tone. Select any work for full-resolution viewing,
            zoom inspection, and room navigation.
          </p>
        </header>

        <div className="room-filter-bar" role="tablist" aria-label="Filter collection by room">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`room-filter-tab ${filter === 'all' ? 'room-filter-tab--active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Works <span>({counts.all})</span>
          </button>
          {MUSEUM_ROOMS.map((room) => (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={filter === room.id}
              className={`room-filter-tab ${filter === room.id ? 'room-filter-tab--active' : ''}`}
              onClick={() => setFilter(room.id)}
            >
              {room.numeral}: {room.label} <span>({counts[room.id] ?? 0})</span>
            </button>
          ))}
        </div>

        {activeRoomDef && (
          <div className="active-room-banner">
            <span
              className="active-room-banner__swatch"
              style={{ backgroundColor: activeRoomDef.wallTone }}
              aria-hidden="true"
            />
            <p className="active-room-banner__text">{activeRoomDef.description}</p>
          </div>
        )}

        <div className="gallery-wall-masonry">
          {filtered.map((art) => (
            <article key={art.id} className="wall-piece">
              <button
                type="button"
                className="wall-piece__button"
                onClick={() => onSelectArtwork(art)}
                aria-label={`Inspect ${art.label}: ${art.mediumNote}`}
              >
                <div className={`frame-outer frame-outer--${art.frame}`}>
                  <div className="frame-liner">
                    <div className="frame-mat">
                      <img
                        src={art.thumbSrc}
                        alt={art.alt}
                        className="wall-piece__img"
                        loading="lazy"
                        width={art.width}
                        height={art.height}
                        style={{ aspectRatio: `${art.width} / ${art.height}` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="wall-piece__plaque">
                  <div>
                    <div className="wall-piece__label">{art.label}</div>
                    <div className="wall-piece__medium">{art.mediumNote}</div>
                  </div>
                  <div className="wall-piece__meta">
                    <div className="wall-piece__swatches" aria-hidden="true">
                      {art.palette.slice(0, 3).map((hex) => (
                        <span
                          key={hex}
                          className="wall-piece__dot"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="wall-piece__dims">{art.orientation}</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
