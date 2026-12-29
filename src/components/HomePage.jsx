import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AMENITIES,
  CONTACT,
  FAQS,
  HOUSE_POLICIES,
  LANDMARKS,
  MEAL_TIMINGS,
  MEDIA,
  PROPERTY_LOCATION,
  RESIDENTS,
  ROOMS,
  WEEKLY_MENU,
} from "../data/residence";
import { SafeImage } from "./SafeImage";
import { RoomCard } from "./RoomCard";
import { ResidenceMap } from "./ResidenceMap";
import { GallerySection } from "./GallerySection";
import { useBooking } from "./BookingModal";

const ROOM_FILTERS = ["All", "Private", "Twin", "Triple", "Women", "Men"];
const DAYS = Object.keys(WEEKLY_MENU);

export function HomePage() {
  const { openBooking } = useBooking();
  const [roomFilter, setRoomFilter] = useState("All");
  const [activeDay, setActiveDay] = useState("Mon");
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [routeState, setRouteState] = useState({ loading: false, error: null, details: null, label: "" });

  const filteredRooms = ROOMS.filter((room) => {
    if (roomFilter === "All") return true;
    if (roomFilter === "Women" || roomFilter === "Men") return room.wings.includes(roomFilter);
    return room.category === roomFilter;
  });

  const dayMenu = WEEKLY_MENU[activeDay];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="hero-wrap">
        <div className="container">
          <div className="hero-frame">
            <div className="hero-media hero-media-mural">
              <SafeImage
                src={MEDIA.heroLounge.src}
                alt={MEDIA.heroLounge.alt}
                fallbackTitle={CONTACT.brandFull}
                eager
              />
            </div>
            <div className="hero-scrim" aria-hidden="true" />
            <div className="hero-content">
              <p className="hero-location">Plot 14/1 · Beside Ratnadeep · TNGO’s Colony, Gachibowli</p>
              <h1 className="display-title">{CONTACT.brandFull}</h1>
              <p className="hero-sub">
                3-sharing at ₹9,000 (negotiable), 2-sharing at ₹11,500, and single rooms from
                ₹16,000 (negotiable by suite size). AC &amp; TV in every room, daily deep cleaning,
                RO water filter on every floor, and home-style Andhra &amp; North Indian meals.
              </p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-light"
                  onClick={() => openBooking()}
                >
                  Reserve a Bed
                </button>
                <Link to="/gallery" className="text-link-light">
                  Tour real photos
                </Link>
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero */}
          <div className="summary-strip" aria-label="Residence overview">
            <div className="summary-item">
              <span className="summary-value">From ₹9,000 / mo</span>
              <span className="summary-label">3-Share ₹9k* · 2-Share ₹11.5k · Single ₹16k*</span>
            </div>
            <div className="summary-item">
              <span className="summary-value">AC &amp; TV Every Room</span>
              <span className="summary-label">Daily deep cleaning · RO every floor</span>
            </div>
            <div className="summary-item">
              <span className="summary-value">Non-Veg 4× / Week</span>
              <span className="summary-label">Office lunch box · Sunday live dosa</span>
            </div>
            <div className="summary-item">
              <span className="summary-value">81218 39933</span>
              <span className="summary-label">Direct desk · Alt 95504 62228</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Living Spaces & Tariff */}
      <section id="rooms-section" className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">Residences &amp; monthly tariff</span>
              <h2 className="section-title">Designed for quiet rest and focused work</h2>
              <p className="lead">
                Every room includes solid teak furniture, an orthopedic mattress, wardrobe storage,
                attached bath, daily cleaning, meals, and high-speed Wi-Fi.
              </p>
            </div>
            <div className="filter-bar" role="group" aria-label="Filter room types">
              {ROOM_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={roomFilter === filter}
                  className={`filter-btn${roomFilter === filter ? " active" : ""}`}
                  onClick={() => setRoomFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="rooms-grid">
            {filteredRooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Amenities & House Standards (Asymmetric Bento Grid) */}
      <section id="amenities-section" className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">Included in your stay</span>
              <h2 className="section-title">Everyday essentials maintained with care</h2>
              <p className="lead">
                Rather than flashy gimmicks, we invest in reliable fiber internet, clean sunlit
                rooms, honest food, and responsive on-site care.
              </p>
            </div>
            <Link to="/amenities" className="text-link">
              View all amenities &amp; rules
            </Link>
          </div>

          <div className="bento-grid">
            {AMENITIES.map((item) => (
              <article
                key={item.num}
                className={`bento-card${item.wide ? " bento-span-2" : ""}`}
              >
                {item.image && (
                  <div className="media-box bento-card-photo">
                    <SafeImage
                      src={item.image.src}
                      alt={item.image.alt}
                      fallbackTitle={item.title}
                    />
                  </div>
                )}
                <div className="bento-card-body">
                  <span className="bento-num">{item.num}</span>
                  <h3 className="sub-title">{item.title}</h3>
                  <p style={{ fontSize: "0.9375rem", color: "var(--ink-muted)", lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                  <div className="bento-detail">{item.detail}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dining & Weekly Menu */}
      <section id="dining-section" className="section">
        <div className="container">
          <div className="split-grid">
            <div className="media-box split-media">
              <SafeImage
                src={MEDIA.diningKitchen.src}
                alt={MEDIA.diningKitchen.alt}
                fallbackTitle="In-house dining hall"
              />
            </div>

            <div className="split-panel">
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="kicker">The Residence Kitchen</span>
                <h2 className="section-title">Andhra &amp; North Indian meals, Sunday live dosa</h2>
                <p className="lead">
                  Fresh morning breakfasts, rotating aromatic Andhra and North Indian lunches with
                  morning office lunch boxes, 6-day dinners with non-veg 4 times a week, and a
                  Sunday dinner live dosa counter.
                </p>
              </div>

              <div className="filter-bar" role="tablist" aria-label="Select day of week">
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={activeDay === day}
                    className={`filter-btn${activeDay === day ? " active" : ""}`}
                    onClick={() => setActiveDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="menu-table" role="tabpanel" aria-label={`${activeDay} menu`}>
                <div className="menu-row">
                  <span className="menu-slot">Breakfast</span>
                  <span className="menu-desc">{dayMenu.breakfast}</span>
                </div>
                <div className="menu-row">
                  <span className="menu-slot">Lunch</span>
                  <span className="menu-desc">{dayMenu.lunch}</span>
                </div>
                <div className="menu-row">
                  <span className="menu-slot">Dinner</span>
                  <span className="menu-desc">{dayMenu.dinner}</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                <span style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                  {MEAL_TIMINGS[2].label}: {MEAL_TIMINGS[2].time} · {MEAL_TIMINGS[1].time}
                </span>
                <Link to="/dining" className="text-link">
                  Full weekly menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4b. Real Property Photo Gallery */}
      <section id="gallery-section" className="section section-surface">
        <div className="container">
          <GallerySection
            maxItems={8}
            ctaLink={
              <Link to="/gallery" className="text-link">
                View all 16 real photos
              </Link>
            }
          />
        </div>
      </section>

      {/* 5. Hyderabad Location & Connectivity */}
      <section id="location-section" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">TNGO’s Colony · Gachibowli</span>
              <h2 className="section-title">Exact location &amp; live commute routes</h2>
              <p className="lead">
                Located right in the Gachibowli / Gowlidoddi corridor. Select any Hyderabad hub
                below to calculate the live driving route directly on Google Maps.
              </p>
            </div>
            <Link to="/location" className="text-link">
              Open commute guide
            </Link>
          </div>

          <div className="split-grid">
            <div className="map-card">
              <ResidenceMap
                destinationQuery={selectedLandmark?.query || ""}
                destinationLabel={selectedLandmark?.name || ""}
                travelMode="DRIVING"
                height={380}
                onRouteStatus={(status, label) =>
                  setRouteState({ ...status, label })
                }
              />

              {routeState.loading && (
                <div className="route-summary-bar">
                  <span>Calculating route to {selectedLandmark?.name}…</span>
                </div>
              )}
              {routeState.error && (
                <div className="route-summary-bar" style={{ background: "var(--danger-soft)", borderColor: "#f3c7c7", color: "var(--danger)" }}>
                  <span>{routeState.error}</span>
                </div>
              )}
              {routeState.details && !routeState.loading && (
                <div className="route-summary-bar">
                  <span>
                    To <strong>{routeState.label}</strong>
                  </span>
                  <span className="tabular" style={{ fontWeight: 600, color: "var(--accent)" }}>
                    {routeState.details.distanceKm} km · {routeState.details.durationText} drive
                  </span>
                </div>
              )}

              <div className="map-actions-row">
                <span style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                  Pin: {PROPERTY_LOCATION.lat}, {PROPERTY_LOCATION.lng}
                </span>
                <a
                  href={PROPERTY_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ fontSize: "0.875rem" }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}>
              <table className="landmark-table">
                <thead>
                  <tr>
                    <th>Destination</th>
                    <th>Category</th>
                    <th>Route</th>
                  </tr>
                </thead>
                <tbody>
                  {LANDMARKS.slice(0, 7).map((lm) => {
                    const active = selectedLandmark?.name === lm.name;
                    return (
                      <tr key={lm.name} className={active ? "selected-row" : ""}>
                        <td>
                          <button
                            type="button"
                            className="landmark-btn"
                            onClick={() => setSelectedLandmark(lm)}
                          >
                            {lm.name}
                          </button>
                        </td>
                        <td style={{ color: "var(--ink-muted)", fontSize: "0.875rem" }}>
                          {lm.category}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="text-link"
                            style={{ fontSize: "0.8125rem" }}
                            onClick={() => setSelectedLandmark(lm)}
                          >
                            {active ? "Showing" : "Check route"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={{ fontSize: "0.875rem", color: "var(--ink-muted)" }}>
                  <strong style={{ color: "var(--ink)" }}>Area:</strong> {CONTACT.address}
                </p>
                <a
                  href={PROPERTY_LOCATION.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ alignSelf: "flex-start" }}
                >
                  Get Directions on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Resident Notes & Transparent Policies */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">From current residents</span>
              <h2 className="section-title">Calm mornings, reliable upkeep</h2>
            </div>
          </div>

          <div className="proof-grid" style={{ marginBottom: "64px" }}>
            {RESIDENTS.map((r) => (
              <blockquote key={r.name} className="quote-card">
                <p className="quote-text">“{r.quote}”</p>
                <footer className="quote-meta">
                  <span className="quote-name">{r.name}</span>
                  <span className="quote-role">{r.role}</span>
                  <span className="quote-role">{r.stay}</span>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="section-head" style={{ marginBottom: "24px" }}>
            <div className="section-head-copy">
              <span className="kicker">Clear terms</span>
              <h2 className="section-title">No hidden charges or rigid lock-ins</h2>
            </div>
          </div>

          <div className="policy-grid">
            {HOUSE_POLICIES.map((p) => (
              <div key={p.item} className="policy-row">
                <span className="policy-key">{p.item}</span>
                <span className="policy-val">{p.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="section section-surface">
        <div className="container" style={{ maxWidth: "920px" }}>
          <div className="section-head" style={{ marginBottom: "24px" }}>
            <div className="section-head-copy">
              <span className="kicker">Common questions</span>
              <h2 className="section-title">Before you move in</h2>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>
                  <span>{item.q}</span>
                  <span aria-hidden="true" style={{ fontSize: "1.2rem", color: "var(--ink-muted)" }}>
                    +
                  </span>
                </summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Conversion Band */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2 className="section-title" style={{ color: "#f7f7f4" }}>
                Walk through the rooms this week
              </h2>
              <p>
                Visit daily between 9:00 AM and 8:00 PM IST. Meet the resident caretaker, taste
                lunch from the kitchen, and check exact floor availability with zero obligation.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
              <button
                type="button"
                className="btn-light"
                onClick={() => openBooking()}
              >
                Book via WhatsApp
              </button>
              <Link to="/visit" className="text-link-light">
                Schedule a walkthrough
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
