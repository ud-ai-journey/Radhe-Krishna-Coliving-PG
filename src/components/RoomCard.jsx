import React from "react";
import { Link } from "react-router-dom";
import { formatINR } from "../data/residence";
import { SafeImage } from "./SafeImage";
import { RoomFloorPlan } from "./FloorPlan";
import { useBooking } from "./BookingModal";

export function RoomCard({ room }) {
  const { openBooking } = useBooking();
  const sharingType =
    room.occupancy === 1 ? "single" : room.occupancy === 2 ? "double" : "triple";
  const defaultWing =
    room.category === "Couple"
      ? "Couples / Top Floor Suite"
      : room.wings.includes("Women") && !room.wings.includes("Men")
        ? "Women’s Wing"
        : "Men’s Wing";
  const categoryLabel =
    room.category === "Private"
      ? "Single sharing"
      : room.category === "Twin"
        ? "Twin sharing"
        : room.category === "Couple"
          ? "Couple double sharing"
          : "Triple sharing";
  return (
    <article className="room-card">
      <Link to={`/rooms/${room.slug}`} className="media-box room-card-media">
        {room.image ? (
          <SafeImage
            src={room.image.src}
            alt={room.image.alt}
            fallbackTitle={room.name}
          />
        ) : (
          <div className="room-card-plan">
            <span className="kicker">Architectural layout</span>
            <RoomFloorPlan type={room.planType} areaSqFt={room.areaSqFt} compact />
            <span style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>
              {room.floor} · {room.balcony}
            </span>
          </div>
        )}
      </Link>

      <div className="room-card-body">
        <div className="meta-line">
          <span>{categoryLabel}</span>
          <span className="meta-sep" aria-hidden="true">·</span>
          <span className="tabular">{room.areaSqFt} sq ft</span>
          <span className="meta-sep" aria-hidden="true">·</span>
          <span>{room.wings.join(" & ")}</span>
        </div>

        <h3 className="sub-title">
          <Link to={`/rooms/${room.slug}`}>{room.name}</Link>
        </h3>

        <p style={{ fontSize: "0.9rem", color: "var(--ink-muted)", lineHeight: 1.55 }}>
          {room.summary}
        </p>

        <div className="room-card-price-row">
          <div>
            <span className="price-figure">{formatINR(room.monthlyRent)}</span>{" "}
            <span className="price-unit">/ month · {room.priceNote || "AC, TV & meals"}</span>
          </div>
          <span style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }} className="tabular">
            {room.available} open
          </span>
        </div>

        <div className="room-card-actions">
          <Link to={`/rooms/${room.slug}`} className="text-link">
            Inspect room
          </Link>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: "38px", padding: "6px 14px", fontSize: "0.875rem" }}
            onClick={() =>
              openBooking({
                sharingType,
                roomName: room.name,
                wing: defaultWing,
              })
            }
          >
            Reserve bed
          </button>
        </div>
      </div>
    </article>
  );
}
