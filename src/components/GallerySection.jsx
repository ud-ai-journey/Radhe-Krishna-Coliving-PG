import React, { useEffect, useState } from "react";
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from "../data/residence";
import { SafeImage } from "./SafeImage";

export function GallerySection({
  title = "Inside Radhe Krishna",
  kicker = "Real property photographs",
  lead = "Enhanced photographs of our actual rooms, dining hall, covered rooftop terrace, laundry bay, safety corridors, and TNGO’s Colony surroundings.",
  maxItems = null,
  headingTag = "h2",
  ctaLink = null,
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = GALLERY_PHOTOS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory,
  );
  const visible = maxItems ? filtered.slice(0, maxItems) : filtered;
  const activePhoto = lightboxIdx !== null ? visible[lightboxIdx] : null;

  useEffect(() => {
    setLightboxIdx(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i + 1) % visible.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i - 1 + visible.length) % visible.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, visible.length]);

  const Heading = headingTag;

  return (
    <div>
      <div className="section-head">
        <div className="section-head-copy">
          <span className="kicker">{kicker}</span>
          <Heading className={headingTag === "h1" ? "display-title" : "section-title"}>
            {title}
          </Heading>
          <p className="lead">{lead}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" }}>
          <div className="filter-bar" role="group" aria-label="Filter photo gallery">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                className={`filter-btn${activeCategory === cat ? " active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          {ctaLink}
        </div>
      </div>

      <div className="gallery-grid">
        {visible.map((photo, idx) => (
          <button
            key={photo.label}
            type="button"
            className="gallery-tile"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`Open photo: ${photo.label}`}
          >
            <div className="media-box ratio-4-3 gallery-tile-media">
              <SafeImage src={photo.src} alt={photo.alt} fallbackTitle={photo.label} />
            </div>
            <div className="gallery-tile-meta">
              <span className="gallery-tile-title">{photo.label}</span>
              <span className="gallery-tile-cat">{photo.category}</span>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={() => setLightboxIdx(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-topbar">
              <div>
                <span className="lightbox-title">{activePhoto.label}</span>
                <span className="lightbox-count tabular">
                  {lightboxIdx + 1} / {visible.length}
                </span>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo viewer"
              >
                Close
              </button>
            </div>

            <div className="lightbox-stage">
              <img src={activePhoto.src} alt={activePhoto.alt} />
            </div>

            <div className="lightbox-footer">
              <p className="lightbox-caption">{activePhoto.caption}</p>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + visible.length) % visible.length)
                  }
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setLightboxIdx((i) => (i + 1) % visible.length)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
