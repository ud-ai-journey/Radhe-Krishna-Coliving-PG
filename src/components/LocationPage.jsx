import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CONTACT, LANDMARKS, MEDIA, PROPERTY_LOCATION } from "../data/residence";
import { ResidenceMap } from "./ResidenceMap";
import { SafeImage } from "./SafeImage";

const CATEGORIES = ["All", "IT Parks", "Metro", "Education", "Hospitals & Leisure"];
const MODES = [
  { id: "DRIVING", label: "Drive" },
  { id: "TWO_WHEELER", label: "Two-wheeler" },
  { id: "WALKING", label: "Walk" },
];

export function LocationPage() {
  const [cat, setCat] = useState("All");
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [travelMode, setTravelMode] = useState("DRIVING");
  const [routeState, setRouteState] = useState({ loading: false, error: null, details: null, label: "" });
  const visible = LANDMARKS.filter((lm) => cat === "All" || lm.category === cat);

  return (
    <div className="location-page section">
      <div className="container">
        <div className="location-hero">
          <div>
            <span className="kicker">Location &amp; connectivity</span>
            <h1 className="display-title">The city, a little closer.</h1>
            <p className="lead">
              Radhe Krishna is beside Ratnadeep in Phase-1, TNGO’s Colony — a practical Gachibowli
              address for workdays, campus commutes, and everyday errands.
            </p>
          </div>
          <div className="location-hero-actions">
            <a href={PROPERTY_LOCATION.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Get directions
            </a>
            <Link to="/visit" className="btn-secondary">Book a visit</Link>
          </div>
        </div>

        <div className="location-toolbar">
          <div className="location-control-group">
            <span className="location-control-label">Show nearby</span>
            <div className="filter-bar" role="group" aria-label="Filter nearby landmarks">
              {CATEGORIES.map((category) => (
                <button key={category} type="button" aria-pressed={cat === category} className={`filter-btn${cat === category ? " active" : ""}`} onClick={() => setCat(category)}>
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="location-control-group">
            <span className="location-control-label">Travel mode</span>
            <div className="filter-bar" role="group" aria-label="Select travel mode">
              {MODES.map((mode) => (
                <button key={mode.id} type="button" aria-pressed={travelMode === mode.id} className={`filter-btn${travelMode === mode.id ? " active" : ""}`} onClick={() => setTravelMode(mode.id)}>
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="location-layout">
          <div className="location-map-panel map-card">
            <ResidenceMap
              destinationQuery={selectedLandmark?.query || ""}
              destinationLabel={selectedLandmark?.name || ""}
              travelMode={travelMode}
              height={440}
              onRouteStatus={(status, label) => setRouteState({ ...status, label })}
            />
            {routeState.loading && <div className="route-summary-bar">Calculating route to {selectedLandmark?.name}…</div>}
            {routeState.error && <div className="route-summary-bar location-error">{routeState.error}</div>}
            {routeState.details && !routeState.loading && (
              <div className="route-summary-bar">
                <span><strong>{routeState.label}</strong> · {MODES.find((m) => m.id === travelMode)?.label}</span>
                <span className="tabular location-route-distance">{routeState.details.distanceKm} km · {routeState.details.durationText}</span>
              </div>
            )}
            <div className="map-actions-row">
              <span className="tabular location-coordinates">Exact pin: {PROPERTY_LOCATION.lat}, {PROPERTY_LOCATION.lng}</span>
              <div className="location-map-links">
                {selectedLandmark && <button type="button" className="text-link" onClick={() => setSelectedLandmark(null)}>Clear route</button>}
                <a href={PROPERTY_LOCATION.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-link">Open in Google Maps</a>
              </div>
            </div>
          </div>

          <aside className="location-side-panel">
            <div className="location-neighborhood-card">
              <div className="media-box location-neighborhood-photo">
                <SafeImage src={MEDIA.propertyBuilding.src} alt={MEDIA.propertyBuilding.alt} fallbackTitle="Radhe Krishna building frontage" />
              </div>
              <div className="location-address-copy">
                <span className="kicker">Your everyday radius</span>
                <h2>Beside Ratnadeep</h2>
                <p>{CONTACT.address}</p>
                <p className="location-muted">Daily visits from 9:00 AM – 8:00 PM. Call {CONTACT.phone} for live gate directions.</p>
                <a href={PROPERTY_LOCATION.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-link">View the listing</a>
              </div>
            </div>

            <div className="location-landmarks-card">
              <div className="location-landmarks-head">
                <div>
                  <span className="kicker">Nearby commute guide</span>
                  <h2>From the house</h2>
                </div>
                <span className="location-count">{visible.length} places</span>
              </div>
              <div className="location-landmark-list">
                {visible.map((landmark) => {
                  const active = selectedLandmark?.name === landmark.name;
                  return (
                    <article className={`location-landmark${active ? " active" : ""}`} key={landmark.name}>
                      <div>
                        <strong>{landmark.name}</strong>
                        <span>{landmark.category}</span>
                      </div>
                      <button type="button" className="text-link" onClick={() => setSelectedLandmark(landmark)}>{active ? "Selected" : "Show route"}</button>
                    </article>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
