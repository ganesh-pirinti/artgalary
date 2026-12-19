import React, { useEffect, useRef, useState } from 'react';
import { ArtworkItem, MUSEUM_ROOMS, RoomDefinition } from '../data/artwork';
import { MuseumGalleryScene } from '../three/MuseumGalleryScene';

interface Gallery3DStageProps {
  artworks: ArtworkItem[];
  reducedMotion: boolean;
  onSelectArtwork: (artwork: ArtworkItem) => void;
  onOpenCollection: () => void;
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const Gallery3DStage: React.FC<Gallery3DStageProps> = ({
  artworks,
  reducedMotion,
  onSelectArtwork,
  onOpenCollection,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<MuseumGalleryScene | null>(null);

  const [webglSupported, setWebglSupported] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(artworks.length);
  const [stageProgress, setStageProgress] = useState(0);
  const [hoverInfo, setHoverInfo] = useState<{
    artwork: ArtworkItem;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglSupported(false);
      return;
    }

    const container = canvasContainerRef.current;
    if (!container) return;

    const scene = new MuseumGalleryScene({
      container,
      artworks,
      reducedMotion,
      onProgressReady: (loaded, total) => {
        setLoadedCount(loaded);
        setTotalCount(total);
      },
      onSelectArtwork: (art) => onSelectArtwork(art),
      onHoverArtwork: (art, x, y) => {
        if (!art) {
          setHoverInfo(null);
        } else {
          setHoverInfo({ artwork: art, x, y });
        }
      },
      onError: () => setLoadError(true),
    });
    sceneRef.current = scene;

    if (reducedMotion) {
      scene.setScrollProgress(0.02);
      return () => {
        scene.dispose();
        sceneRef.current = null;
      };
    }

    const updateProgressFromScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      setStageProgress(p);
      scene.setScrollProgress(p);
    };

    updateProgressFromScroll();
    window.addEventListener('scroll', updateProgressFromScroll, { passive: true });
    window.addEventListener('resize', updateProgressFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgressFromScroll);
      window.removeEventListener('resize', updateProgressFromScroll);
      scene.dispose();
      sceneRef.current = null;
    };
  }, [artworks, reducedMotion, onSelectArtwork]);

  const currentRoom: RoomDefinition =
    [...MUSEUM_ROOMS].reverse().find((r) => stageProgress >= r.scrollStop - 0.02) ??
    MUSEUM_ROOMS[0];

  const heroCaptionVisible = stageProgress < 0.09;
  const heroArt = artworks[0];

  const handleJumpToRoom = (room: RoomDefinition) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (reducedMotion) {
      setStageProgress(room.scrollStop);
      sceneRef.current?.setScrollProgress(room.scrollStop);
      return;
    }
    const scrollable = wrapper.offsetHeight - window.innerHeight;
    const targetY = wrapper.offsetTop + Math.max(0, scrollable * room.scrollStop);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleEnterWalkthrough = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const targetY = wrapper.offsetTop + Math.min(window.innerHeight * 1.15, wrapper.offsetHeight * 0.14);
    window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="gallery"
      ref={wrapperRef}
      className={`gallery-stage-wrapper ${reducedMotion ? 'gallery-stage-wrapper--reduced' : ''}`}
      aria-label="Walk-through three-dimensional exhibition museum"
    >
      <div className="gallery-stage-sticky">
        {webglSupported && !loadError ? (
          <div
            ref={canvasContainerRef}
            className="gallery-canvas-container"
            aria-hidden="true"
          />
        ) : (
          <div className="webgl-fallback-room">
            <div className="webgl-fallback-frame">
              <div className="webgl-fallback-mat">
                <img src={heroArt.src} alt={heroArt.alt} />
              </div>
            </div>
          </div>
        )}

        <div className="gallery-stage-vignette" aria-hidden="true" />

        {hoverInfo && (
          <div
            className="canvas-hover-tooltip"
            style={{
              left: Math.min(window.innerWidth - 200, Math.max(16, hoverInfo.x + 16)),
              top: Math.max(68, hoverInfo.y - 40),
            }}
            aria-hidden="true"
          >
            <span>{hoverInfo.artwork.label}</span>
            <span className="canvas-hover-tooltip__sub">Click to inspect</span>
          </div>
        )}

        <div className="gallery-overlay">
          <div
            className="hero-caption"
            style={{
              opacity: heroCaptionVisible ? 1 : 0,
              transform: heroCaptionVisible ? 'translateY(0)' : 'translateY(-16px)',
            }}
          >
            <p className="hero-caption__eyebrow">Five-Room Exhibition · {artworks.length} Original Works</p>
            <h1 className="hero-caption__title">Step Inside the Gallery</h1>
            <p className="hero-caption__subtitle">
              Scroll to walk continuously through five architectural halls, or click any
              framed piece on the walls for a full-resolution close-up.
            </p>
          </div>

          <div className="gallery-bottom-bar">
            <div className="room-status-block">
              <div className="act-indicator" aria-live="polite">
                <div className="act-indicator__step">
                  {loadedCount < totalCount && webglSupported && !loadError
                    ? `Preparing Hall · ${loadedCount}/${totalCount}`
                    : `${currentRoom.numeral} / ${MUSEUM_ROOMS.length} Halls`}
                </div>
                <div className="act-indicator__label">{currentRoom.label}</div>
                <div className="act-indicator__sub">{currentRoom.subtitle}</div>
              </div>

              <div className="room-wayfinder" role="group" aria-label="Jump to exhibition room">
                {MUSEUM_ROOMS.map((room, idx) => (
                  <button
                    key={room.id}
                    type="button"
                    className={`room-wayfinder__btn ${currentRoom.id === room.id ? 'room-wayfinder__btn--active' : ''}`}
                    onClick={() => handleJumpToRoom(room)}
                    title={`${room.numeral}: ${room.label}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="gallery-actions">
              {stageProgress < 0.08 && !reducedMotion && (
                <button
                  type="button"
                  className="btn-enter-cue"
                  onClick={handleEnterWalkthrough}
                >
                  Walk Through
                  <span aria-hidden="true">↓</span>
                </button>
              )}
              <button
                type="button"
                className="btn-inspect-floating"
                onClick={onOpenCollection}
              >
                All {artworks.length} Works
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
