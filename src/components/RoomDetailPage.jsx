import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ROOMS, formatINR } from "../data/residence";
import { SafeImage } from "./SafeImage";
import { RoomFloorPlan } from "./FloorPlan";
import { useBooking } from "./BookingModal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function RoomDetailPage() {
  const { slug } = useParams();
  const { openBooking } = useBooking();
  const room = ROOMS.find((r) => r.slug === slug);
  const [activePhoto, setActivePhoto] = useState(0);
  const [months, setMonths] = useState(3);

  if (!room) {
    return (
      <div className="section">
        <div className="container" style={{ maxWidth: "620px" }}>
          <span className="kicker">Not found</span>
          <h1 className="section-title" style={{ marginBlock: "12px" }}>
            This room category does not exist.
          </h1>
          <Link to="/rooms" className="btn-primary">
            Back to all rooms
          </Link>
        </div>
      </div>
    );
  }

  const rent = room.monthlyRent;
  const estTotal = rent * months + room.deposit;
  const related = ROOMS.filter((r) => r.slug !== room.slug).slice(0, 3);
  const currentMedia = room.gallery[activePhoto] || room.gallery[0];

  return (
    <div className="section">
      <div className="container">
        <div style={{ marginBottom: "28px" }}>
          <Link to="/rooms" className="text-link" style={{ fontSize: "0.875rem" }}>
            Back to all rooms
          </Link>
        </div>

        <div className="detail-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            <div>
              <div className="meta-line" style={{ marginBottom: "10px" }}>
                <span>{room.category}</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <span className="tabular">{room.areaSqFt} sq ft</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <span>{room.floor}</span>
              </div>
              <h1 className="display-title">{room.name}</h1>
              <p className="lead" style={{ marginTop: "14px" }}>
                {room.summary}
              </p>
            </div>

            <div>
              <div className="media-box ratio-16-9">
                <SafeImage
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  fallbackTitle={room.name}
                  eager
                />
              </div>
              <div className="gallery-thumbs">
                {room.gallery.map((media, idx) => (
                  <button
                    key={media.label}
                    type="button"
                    className={`thumb-btn${activePhoto === idx ? " active" : ""}`}
                    aria-label={`View ${media.label}`}
                    onClick={() => setActivePhoto(idx)}
                  >
                    <SafeImage src={media.src} alt={media.alt} fallbackTitle={media.label} />
                  </button>
                ))}
              </div>
              <p style={{ marginTop: "8px", fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                {currentMedia.label}
              </p>
            </div>

            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius-md)",
                padding: "28px",
              }}
            >
              <span className="kicker">Room inclusions</span>
              <h2 className="sub-title" style={{ marginTop: "6px", marginBottom: "18px" }}>
                Everything prepared on move-in day
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "12px",
                }}
              >
                {room.highlights.map((h) => (
                  <div
                    key={h}
                    style={{
                      padding: "12px 14px",
                      background: "var(--canvas)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.9rem",
                    }}
                  >
                    {h}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius-md)",
                padding: "28px",
              }}
            >
              <span className="kicker">Schematic layout</span>
              <h2 className="sub-title" style={{ marginTop: "6px", marginBottom: "18px" }}>
                Typical floor plan ({room.areaSqFt} sq ft)
              </h2>
              <RoomFloorPlan type={room.planType} areaSqFt={room.areaSqFt} />
            </div>
          </div>

          <aside className="sticky-box">
            <div>
              <span className="kicker">{room.tag}</span>
              <div style={{ marginTop: "8px", display: "flex", alignItems: "baseline", gap: "8px" }}>
                <span className="section-title tabular">{formatINR(rent)}</span>
                <span className="price-unit">/ month</span>
              </div>
              <p style={{ fontSize: "0.8125rem", color: "var(--ink-muted)", marginTop: "4px" }}>
                {room.priceNote} · AC, TV, daily deep cleaning, RO water &amp; meals included.
              </p>
            </div>

            <div className="spec-list">
              <div className="spec-row">
                <span className="spec-label">Security deposit (refundable)</span>
                <span className="spec-value">{formatINR(room.deposit)}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Bed configuration</span>
                <span className="spec-value">{room.beds}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Bathroom</span>
                <span className="spec-value">{room.bath}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Balcony / light</span>
                <span className="spec-value">{room.balcony}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Available wings</span>
                <span className="spec-value">{room.wings.join(" & ")}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Open units right now</span>
                <span className="spec-value">{room.available} beds/rooms</span>
              </div>
            </div>

            <div
              style={{
                background: "var(--surface-alt)",
                borderRadius: "var(--radius-sm)",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label htmlFor="stay-months" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                  Estimate stay duration
                </label>
                <span className="tabular" style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                  {months} {months === 1 ? "month" : "months"}
                </span>
              </div>
              <input
                id="stay-months"
                type="range"
                min="1"
                max="12"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent)" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                <span style={{ color: "var(--ink-muted)" }}>Rent + refundable deposit</span>
                <strong className="tabular">{formatINR(estTotal)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn-whatsapp"
              style={{ width: "100%" }}
              onClick={() =>
                openBooking({
                  sharingType:
                    room.occupancy === 1
                      ? "single"
                      : room.occupancy === 2
                        ? "double"
                        : "triple",
                  roomName: room.name,
                  wing:
                    room.wings.includes("Women") && !room.wings.includes("Men")
                      ? "Women’s Wing"
                      : "Men’s Wing",
                })
              }
            >
              <WhatsAppIcon /> Reserve on WhatsApp
            </button>
            <Link
              to={`/visit?room=${room.slug}`}
              className="text-link"
              style={{ alignSelf: "center", fontSize: "0.875rem" }}
            >
              Or schedule an in-person tour
            </Link>
            <p style={{ fontSize: "0.8125rem", color: "var(--ink-muted)", textAlign: "center" }}>
              Zero brokerage · No payment required to schedule a tour.
            </p>
          </aside>
        </div>

        <div style={{ marginTop: "72px", paddingTop: "48px", borderTop: "1px solid var(--line)" }}>
          <div className="section-head" style={{ marginBottom: "28px" }}>
            <h2 className="section-title">Compare other rooms</h2>
            <Link to="/rooms" className="text-link">
              All room types
            </Link>
          </div>
          <div className="rooms-grid">
            {related.map((r) => (
              <div key={r.slug} className="room-card" style={{ padding: "20px", gap: "10px" }}>
                <div className="meta-line">
                  <span>{r.category}</span>
                  <span className="meta-sep" aria-hidden="true">·</span>
                  <span className="tabular">{r.areaSqFt} sq ft</span>
                </div>
                <h3 className="sub-title">{r.name}</h3>
                <p className="tabular" style={{ fontWeight: 600 }}>
                  {formatINR(r.monthlyRent)} / month
                </p>
                <Link to={`/rooms/${r.slug}`} className="text-link" style={{ alignSelf: "flex-start" }}>
                  View details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
