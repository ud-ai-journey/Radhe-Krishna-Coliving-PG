import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CONTACT, PROPERTY_LOCATION } from "../data/residence";
import { useBooking } from "./BookingModal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_ITEMS = [
  { to: "/rooms", label: "Rooms" },
  { to: "/gallery", label: "Gallery" },
  { to: "/amenities", label: "Amenities" },
  { to: "/dining", label: "Dining" },
  { to: "/location", label: "Location" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { openBooking } = useBooking();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          {/* Zone 1: Official brand logo & wordmark */}
          <Link to="/" className="brand-lockup" aria-label={CONTACT.brandFull}>
            <img
              src="/assets/property/radhe-krishna-logo-transparent.png"
              alt="Radhe Krishna Coliving logo"
              className="brand-logo-img"
            />
          </Link>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="header-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="header-actions">
            <button
              type="button"
              className="btn-primary header-cta header-cta-desktop"
              onClick={() => openBooking()}
            >
              Book Room
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile navigation">
          <Link to="/" className="mobile-nav-link">
            Home
          </Link>
          <div className="mobile-menu-photo-strip" aria-label="A glimpse of the house">
            <img src="/assets/property/ac-amenity-enhanced.png" alt="Private room with split AC" />
            <img src="/assets/property/dining-wide.jpeg" alt="Residence dining hall" />
            <img src="/assets/property/terrace-wide.jpeg" alt="Covered rooftop terrace" />
          </div>
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} className="mobile-nav-link">
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            className="btn-primary"
            style={{ marginTop: "20px", width: "100%" }}
            onClick={() => {
              setMenuOpen(false);
              openBooking();
            }}
          >
            <WhatsAppIcon />
            <span>Book Room on WhatsApp</span>
          </button>
          <p style={{ marginTop: "16px", fontSize: "0.875rem", color: "var(--ink-muted)" }}>
            {CONTACT.address}
          </p>
          <p style={{ fontSize: "0.875rem", color: "var(--ink)" }}>
            {CONTACT.phone} · {CONTACT.phoneAlt}
          </p>
          <p style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
            {CONTACT.visitingHours}
          </p>
        </nav>
      )}
      <button type="button" className="mobile-book-bar" onClick={() => openBooking()}>
        <span>Need a room?</span>
        <strong><WhatsAppIcon size={17} /> WhatsApp us</strong>
        <span aria-hidden="true">→</span>
      </button>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <Link to="/" className="footer-logo-link" aria-label={CONTACT.brandFull}>
              <img
                src="/assets/property/radhe-krishna-logo-transparent.png"
                alt="Radhe Krishna Coliving logo"
              className="brand-logo-img footer-logo-img"
              />
            </Link>
            <p style={{ fontSize: "0.9375rem", color: "var(--ink-muted)", maxWidth: "34ch" }}>
              Calm, well-maintained private and shared residences for working professionals and
              research scholars in Gachibowli, Hyderabad.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Residences</h2>
            <ul className="footer-links">
              <li><Link to="/rooms">All Rooms &amp; Tariff</Link></li>
              <li><Link to="/rooms/private-studio">Single Sharing</Link></li>
              <li><Link to="/rooms/executive-twin">Twin Sharing</Link></li>
              <li><Link to="/rooms/couple-double-sharing">Couple Double Sharing</Link></li>
              <li><Link to="/rooms/comfort-triple">Triple Sharing</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-links">
              <li><Link to="/gallery">Photo Gallery</Link></li>
              <li><Link to="/amenities">Amenities &amp; Policies</Link></li>
              <li><Link to="/dining">Kitchen &amp; Weekly Menu</Link></li>
              <li><Link to="/location">Location &amp; Commute</Link></li>
              <li><Link to="/visit">Schedule a Visit</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Visit &amp; Enquiries</h2>
            <ul className="footer-links" style={{ gap: "8px" }}>
              <li>{CONTACT.address}</li>
              <li className="tabular">{CONTACT.phone} · {CONTACT.phoneAlt}</li>
              <li>{CONTACT.email}</li>
              <li>{CONTACT.stayOptions}</li>
              <li>{CONTACT.visitingHours}</li>
              <li>
                <a
                  href={PROPERTY_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ fontSize: "0.875rem" }}
                >
                  Open in Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 {CONTACT.brandFull}, Hyderabad. Direct owner residences · Zero brokerage. Map
            features powered by Google Maps Platform.
          </span>
          <button
            type="button"
            className="text-link"
            style={{ fontSize: "0.8125rem" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
