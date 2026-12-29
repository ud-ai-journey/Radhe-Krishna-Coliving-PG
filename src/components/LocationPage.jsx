import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CONTACT, LANDMARKS, PROPERTY_LOCATION } from "../data/residence";
import { ResidenceMap } from "./ResidenceMap";

const CATEGORIES = ["All", "IT Parks", "Metro", "Education", "Hospitals & Leisure"];
const MODES = [
  { id: "DRIVING", label: "Drive" },
  { id: "TWO_WHEELER", label: "Two-Wheeler" },
  { id: "WALKING", label: "Walk" },
];

export function LocationPage() {
  const [cat, setCat] = useState("All");
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [travelMode, setTravelMode] = useState("DRIVING");
  const [routeState, setRouteState] = useState({
    loading: false,
    error: null,
    details: null,
    label: "",
  });

  const visible = LANDMARKS.filter((lm) => cat === "All" || lm.category === cat);

  return (
    <div className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="kicker">Location &amp; connectivity</span>
            <h1 className="display-title">Gachibowli, Hyderabad</h1>
            <p className="lead">
              View the exact {CONTACT.brandFull} pin on Google Maps and check live route
              distances to Hyderabad’s IT parks, metro stations, universities, and hospitals.
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a
              href={PROPERTY_LOCATION.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Get Directions
            </a>
            <Link to="/visit" className="btn-primary">
              Book a Visit
            </Link>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div className="filter-bar" role="group" aria-label="Filter nearby landmarks">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                className={`filter-btn${cat === c ? " active" : ""}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="filter-bar" role="group" aria-label="Select travel mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={travelMode === m.id}
                className={`filter-btn${travelMode === m.id ? " active" : ""}`}
                onClick={() => setTravelMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="split-grid" style={{ marginBottom: "64px" }}>
          <div className="map-card">
            <ResidenceMap
              destinationQuery={selectedLandmark?.query || ""}
              destinationLabel={selectedLandmark?.name || ""}
              travelMode={travelMode}
              height={460}
              onRouteStatus={(status, label) => setRouteState({ ...status, label })}
            />

            {routeState.loading && (
              <div className="route-summary-bar">
                <span>Calculating route to {selectedLandmark?.name}…</span>
              </div>
            )}
            {routeState.error && (
              <div
                className="route-summary-bar"
                style={{
                  background: "var(--danger-soft)",
                  borderColor: "#f3c7c7",
                  color: "var(--danger)",
                }}
              >
                <span>{routeState.error}</span>
              </div>
            )}
            {routeState.details && !routeState.loading && (
              <div className="route-summary-bar">
                <span>
                  <strong>{routeState.label}</strong> ({MODES.find((m) => m.id === travelMode)?.label})
                </span>
                <span className="tabular" style={{ color: "var(--accent)", fontWeight: 600 }}>
                  {routeState.details.distanceKm} km · {routeState.details.durationText}
                </span>
              </div>
            )}

            <div className="map-actions-row">
              <span className="tabular" style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                Exact pin: {PROPERTY_LOCATION.lat}, {PROPERTY_LOCATION.lng}
              </span>
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                {selectedLandmark && (
                  <button
                    type="button"
                    className="text-link"
                    style={{ fontSize: "0.8125rem" }}
                    onClick={() => setSelectedLandmark(null)}
                  >
                    Clear route
                  </button>
                )}
                <a
                  href={PROPERTY_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ fontSize: "0.8125rem" }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px" }}>
            <table className="landmark-table">
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Category</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((lm) => {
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
                          {active ? "Selected" : "Show route"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius-md)",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span className="kicker">Residence Location</span>
              <p style={{ fontSize: "0.9375rem", fontWeight: 500 }}>{CONTACT.address}</p>
              <p style={{ fontSize: "0.875rem", color: "var(--ink-muted)" }}>
                Visiting hours: {CONTACT.visitingHours} · Call {CONTACT.phone} for live gate
                directions.
              </p>
              <a
                href={PROPERTY_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                style={{ alignSelf: "flex-start", fontSize: "0.875rem" }}
              >
                View listing on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
