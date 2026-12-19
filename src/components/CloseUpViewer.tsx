import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArtworkItem, getRoomById } from '../data/artwork';

interface CloseUpViewerProps {
  artworks: ArtworkItem[];
  selectedIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export const CloseUpViewer: React.FC<CloseUpViewerProps> = ({
  artworks,
  selectedIndex,
  onSelectIndex,
  onClose,
}) => {
  const isOpen = selectedIndex !== null && selectedIndex >= 0 && selectedIndex < artworks.length;
  const artwork = isOpen ? artworks[selectedIndex] : null;

  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [showAlternate, setShowAlternate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0, origX: 0, origY: 0 });
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const resetView = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(3.2, Number((z + 0.35).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.35).toFixed(2)));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const goPrev = useCallback(() => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex - 1 + artworks.length) % artworks.length);
  }, [selectedIndex, artworks.length, onSelectIndex]);

  const goNext = useCallback(() => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex + 1) % artworks.length);
  }, [selectedIndex, artworks.length, onSelectIndex]);

  const toggleFullscreen = useCallback(() => {
    const el = modalRef.current;
    if (!el || !document.fullscreenEnabled) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    resetView();
    setShowAlternate(false);
  }, [selectedIndex, resetView]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === '+' || e.key === '=') {
        zoomIn();
      } else if (e.key === '-') {
        zoomOut();
      } else if (e.key === '0') {
        resetView();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext, zoomIn, zoomOut, resetView]);

  if (!isOpen || !artwork || selectedIndex === null) return null;

  const room = getRoomById(artwork.room);
  const displaySrc =
    showAlternate && artwork.alternateState ? artwork.alternateState.src : artwork.src;
  const displayW =
    showAlternate && artwork.alternateState ? artwork.alternateState.width : artwork.width;
  const displayH =
    showAlternate && artwork.alternateState ? artwork.alternateState.height : artwork.height;

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return;
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || zoom <= 1) return;
    setOffset({
      x: dragStartRef.current.origX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.origY + (e.clientY - dragStartRef.current.y),
    });
  };

  return (
    <div
      ref={modalRef}
      className="closeup-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Close-up inspection of ${artwork.label}`}
    >
      <div className="closeup-toolbar">
        <div className="closeup-toolbar__title-block">
          <div className="closeup-toolbar__label">{artwork.label}</div>
          <div className="closeup-toolbar__sub">
            {room.numeral} · {room.label} — {artwork.mediumNote}
          </div>
        </div>

        <div className="closeup-toolbar__controls">
          {artwork.alternateState && (
            <button
              type="button"
              className={`closeup-btn ${showAlternate ? 'closeup-btn--active' : ''}`}
              onClick={() => setShowAlternate((s) => !s)}
            >
              {showAlternate ? 'Finished State' : artwork.alternateState.label}
            </button>
          )}
          <button
            type="button"
            className="closeup-btn"
            onClick={zoomOut}
            disabled={zoom <= 1}
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="closeup-zoom-readout">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            className="closeup-btn"
            onClick={zoomIn}
            disabled={zoom >= 3.2}
            aria-label="Zoom in"
          >
            +
          </button>
          <button type="button" className="closeup-btn" onClick={resetView}>
            Reset
          </button>
          {typeof document !== 'undefined' && document.fullscreenEnabled && (
            <button type="button" className="closeup-btn" onClick={toggleFullscreen}>
              {isFullscreen ? 'Exit Full' : 'Fullscreen'}
            </button>
          )}
          <button
            ref={closeBtnRef}
            type="button"
            className="closeup-btn closeup-btn--close"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>

      <div
        className="closeup-viewport"
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        style={{ cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in' }}
        onClick={() => {
          if (zoom === 1) zoomIn();
        }}
      >
        <button
          type="button"
          className="closeup-nav-arrow closeup-nav-arrow--prev"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous artwork"
        >
          ‹
        </button>

        <div
          className="closeup-stage"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
          }}
        >
          <div className={`frame-outer frame-outer--${artwork.frame} closeup-frame-shadow`}>
            <div className="frame-liner">
              <div className="frame-mat closeup-mat">
                <img
                  src={displaySrc}
                  alt={artwork.alt}
                  className="closeup-image"
                  width={displayW}
                  height={displayH}
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="closeup-nav-arrow closeup-nav-arrow--next"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next artwork"
        >
          ›
        </button>
      </div>

      <div className="closeup-footer">
        <div className="closeup-footer__left">
          <span>
            {selectedIndex + 1} / {artworks.length}
          </span>
          <span className="closeup-footer__sep">·</span>
          <span>
            {displayW} × {displayH} px ({artwork.orientation})
          </span>
          <span className="closeup-footer__sep">·</span>
          <div className="closeup-palette" aria-label="Observed color tones">
            {artwork.palette.map((hex) => (
              <span
                key={hex}
                className="closeup-palette__swatch"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>
        <span>← / → navigate · Scroll to zoom · Drag to pan · Esc close</span>
      </div>
    </div>
  );
};
