import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MEAL_TIMINGS, MEDIA, WEEKLY_MENU } from "../data/residence";
import { SafeImage } from "./SafeImage";

const DAYS = Object.keys(WEEKLY_MENU);

export function DiningPage() {
  const [selectedDay, setSelectedDay] = useState("Mon");
  const dayData = WEEKLY_MENU[selectedDay];

  return (
    <div className="section">
      <div className="container">
        <div className="split-grid" style={{ marginBottom: "72px" }}>
          <div className="split-panel" style={{ justifyContent: "center" }}>
            <span className="kicker">The Residence Kitchen</span>
            <h1 className="display-title">Andhra &amp; North Indian meals, Sunday live dosa</h1>
            <p className="lead">
              Aromatic Andhra cuisine on some days and North Indian cuisine on others — with
              morning lunch boxes packed by office time. Dinner 6 days a week serves chapathi,
              curry, dal, rice, sambar, and curd, non-veg is served 4 times weekly, and Sunday
              dinner features a live dosa counter (masala, onion, ghee karam &amp; plain dosa).
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "8px" }}>
              <Link to="/visit" className="btn-primary">
                Taste a Meal on Your Tour
              </Link>
              <Link to="/rooms" className="text-link">
                View room tariffs
              </Link>
            </div>
          </div>

          <div className="media-box split-media">
            <SafeImage
              src={MEDIA.diningKitchen.src}
              alt={MEDIA.diningKitchen.alt}
              fallbackTitle="First-floor dining hall"
              eager
            />
          </div>
        </div>

        {/* Daily Meal Timings */}
        <div className="summary-strip" style={{ borderTop: "1px solid var(--line)", marginBottom: "56px" }}>
          {MEAL_TIMINGS.map((m) => (
            <div key={m.label} className="summary-item">
              <span className="summary-value" style={{ fontSize: "1.05rem" }}>{m.label}</span>
              <span className="summary-label">{m.time}</span>
            </div>
          ))}
        </div>

        {/* Interactive Day Menu */}
        <div className="section-head" style={{ marginBottom: "24px" }}>
          <div className="section-head-copy">
            <span className="kicker">Rotating weekly menu</span>
            <h2 className="section-title">Menu for {selectedDay}</h2>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Choose day of the week">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={selectedDay === day}
                className={`filter-btn${selectedDay === day ? " active" : ""}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--line)",
            borderRadius: "var(--radius-md)",
            padding: "8px 28px",
            marginBottom: "56px",
          }}
          role="tabpanel"
        >
          <div className="menu-row">
            <span className="menu-slot">Breakfast</span>
            <span className="menu-desc">{dayData.breakfast}</span>
          </div>
          <div className="menu-row">
            <span className="menu-slot">Lunch &amp; Box</span>
            <span className="menu-desc">{dayData.lunch}</span>
          </div>
          <div className="menu-row" style={{ borderBottom: 0 }}>
            <span className="menu-slot">Dinner</span>
            <span className="menu-desc">{dayData.dinner}</span>
          </div>
        </div>

        <div
          style={{
            background: "var(--accent-soft)",
            border: "1px solid #c7dcdb",
            borderRadius: "var(--radius-md)",
            padding: "24px 28px",
            marginBottom: "56px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <span className="kicker">Every Sunday Dinner</span>
            <h2 className="sub-title" style={{ marginTop: "4px" }}>
              Live Dosa Counter — Masala, Onion, Ghee Karam &amp; Plain Dosa
            </h2>
          </div>
          <span style={{ fontSize: "0.9rem", color: "var(--ink)", fontWeight: 500 }}>
            Plus non-veg served 4 times every week
          </span>
        </div>

        {/* Full Week Overview Table */}
        <div className="section-head" style={{ marginBottom: "20px" }}>
          <div className="section-head-copy">
            <span className="kicker">At a glance</span>
            <h2 className="section-title">Complete weekly overview</h2>
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="landmark-table" style={{ minWidth: "780px" }}>
            <thead>
              <tr>
                <th>Day</th>
                <th>Breakfast</th>
                <th>Lunch</th>
                <th>Dinner</th>
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <tr key={day} className={selectedDay === day ? "selected-row" : ""}>
                  <td>
                    <button
                      type="button"
                      className="landmark-btn"
                      onClick={() => setSelectedDay(day)}
                    >
                      {day}
                    </button>
                  </td>
                  <td style={{ color: "var(--ink-muted)", fontSize: "0.875rem" }}>
                    {WEEKLY_MENU[day].breakfast}
                  </td>
                  <td style={{ color: "var(--ink-muted)", fontSize: "0.875rem" }}>
                    {WEEKLY_MENU[day].lunch}
                  </td>
                  <td style={{ color: "var(--ink-muted)", fontSize: "0.875rem" }}>
                    {WEEKLY_MENU[day].dinner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
