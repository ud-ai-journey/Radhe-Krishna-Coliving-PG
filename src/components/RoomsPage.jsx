import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HOUSE_POLICIES, ROOMS, formatINR } from "../data/residence";
import { RoomCard } from "./RoomCard";

const FILTERS = ["All", "Single", "Twin", "Couple", "Triple", "Women", "Men"];

export function RoomsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visible = ROOMS.filter((r) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Women" || activeFilter === "Men") return r.wings.includes(activeFilter);
    if (activeFilter === "Single") return r.category === "Private";
    return r.category === activeFilter;
  });

  return (
    <div className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="kicker">Rooms &amp; monthly tariff</span>
            <h1 className="display-title">Choose your space</h1>
            <p className="lead">
              Four ways to stay: single sharing from ₹16,000/mo, twin sharing at ₹11,500/mo,
              couple double sharing at ₹23,000/room, and triple sharing at ₹9,000/mo (negotiable).
              Every room includes AC, TV, daily deep cleaning, RO water on every floor, and daily
              home-style meals.
            </p>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <div className="filter-bar" role="group" aria-label="Filter rooms by occupancy or wing">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={activeFilter === f}
                className={`filter-btn${activeFilter === f ? " active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="rooms-grid" style={{ marginBottom: "64px" }}>
          {visible.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>

        {/* Comparison Table */}
        <div className="section-head" style={{ marginBottom: "20px" }}>
          <div className="section-head-copy">
            <span className="kicker">Side-by-side comparison</span>
            <h2 className="section-title">Monthly tariff sheet</h2>
          </div>
          <Link to="/visit" className="btn-primary">
            Book a Walkthrough
          </Link>
        </div>

        <div style={{ overflowX: "auto", marginBottom: "56px" }}>
          <table className="landmark-table" style={{ minWidth: "720px" }}>
            <thead>
              <tr>
                <th>Room Type</th>
                <th>Area</th>
                <th>Occupancy</th>
                <th>Wings</th>
                <th>Monthly Tariff</th>
                <th>Pricing Note</th>
                <th>Deposit</th>
              </tr>
            </thead>
            <tbody>
              {ROOMS.map((r) => (
                <tr key={r.slug}>
                  <td>
                    <Link to={`/rooms/${r.slug}`} className="landmark-btn">
                      {r.name}
                    </Link>
                  </td>
                  <td className="tabular">{r.areaSqFt} sq ft</td>
                  <td className="tabular">{r.occupancy === 1 ? "Single" : `${r.occupancy} sharing`}</td>
                  <td>{r.wings.join(", ")}</td>
                  <td className="tabular" style={{ fontWeight: 600 }}>{formatINR(r.monthlyRent)}</td>
                  <td style={{ color: "var(--ink-muted)", fontSize: "0.875rem" }}>{r.priceNote}</td>
                  <td className="tabular">{formatINR(r.deposit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="section-head" style={{ marginBottom: "20px" }}>
          <div className="section-head-copy">
            <span className="kicker">Stay terms</span>
            <h2 className="section-title">Simple policies, zero surprises</h2>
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
    </div>
  );
}
