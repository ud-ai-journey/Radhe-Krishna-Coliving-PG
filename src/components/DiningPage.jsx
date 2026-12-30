import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MEAL_TIMINGS, MEDIA, WEEKLY_MENU } from "../data/residence";
import { SafeImage } from "./SafeImage";

const DAYS = Object.keys(WEEKLY_MENU);

const MENU_DAY_IMAGES = Object.fromEntries(
  DAYS.map((day) => [
    day,
    {
      src: `/assets/menu/menu-${day.toLowerCase()}.png`,
      alt: `${day} menu visual showing the dishes listed for the day`,
    },
  ]),
);

const MENU_VISUALS = [
  {
    label: "Real buffet counter",
    title: "Breakfast service",
    text: "Rotating morning choices including idli, bonda, uthappam, poha, dosa, pesarattu and poori.",
    image: MEDIA.buffetCounter,
  },
  {
    label: "Real dining hall",
    title: "Andhra & North Indian lunch",
    text: "Rice, dal, curry, sambar, phulkas and curd packed by office time.",
    image: MEDIA.diningWide,
  },
  {
    label: "Real kitchen setting",
    title: "Sunday live dosa dinner",
    text: "Masala, onion, ghee karam and plain dosa made fresh at the counter. Non-veg rotates four times a week.",
    image: MEDIA.diningKitchen,
  },
];

export function DiningPage() {
  const [selectedDay, setSelectedDay] = useState("Mon");
  const dayData = WEEKLY_MENU[selectedDay];

  return (
    <div className="dining-page section">
      <div className="container">
        <div className="split-grid dining-hero-grid" style={{ marginBottom: "72px" }}>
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
        <div className="section-head dining-section-head" style={{ marginBottom: "24px" }}>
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

        <div className="menu-day-panel" role="tabpanel">
          <div className="menu-day-panel-image media-box">
            <SafeImage src={MENU_DAY_IMAGES[selectedDay].src} alt={MENU_DAY_IMAGES[selectedDay].alt} fallbackTitle={`${selectedDay} menu`} />
            <span>{selectedDay} menu</span>
          </div>
          <div className="menu-day-panel-copy">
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
        </div>

        <div className="menu-feature-intro">
          <span className="kicker">Real residence photography</span>
          <p>The day visuals above are generated from the exact menu text. These supporting cards show the actual dining and buffet spaces at the residence.</p>
        </div>

        <div className="menu-feature-grid" aria-label="Food and dining highlights">
          {MENU_VISUALS.map((item) => (
            <article className="menu-feature-card" key={item.label}>
              <div className="media-box menu-feature-image">
                <SafeImage src={item.image.src} alt={item.image.alt} fallbackTitle={item.title} />
                <span>{item.label}</span>
              </div>
              <div className="menu-feature-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="menu-photo-rail" aria-label="Real photos from the residence kitchen and common areas">
          <figure>
            <div className="media-box menu-photo-rail-image">
              <SafeImage src={MEDIA.diningWide.src} alt={MEDIA.diningWide.alt} fallbackTitle="Dining hall" />
            </div>
            <figcaption>Dining hall</figcaption>
          </figure>
          <figure>
            <div className="media-box menu-photo-rail-image">
              <SafeImage src={MEDIA.buffetCounter.src} alt={MEDIA.buffetCounter.alt} fallbackTitle="Buffet counter" />
            </div>
            <figcaption>Daily buffet counter</figcaption>
          </figure>
          <figure>
            <div className="media-box menu-photo-rail-image">
              <SafeImage src={MEDIA.terraceWide.src} alt={MEDIA.terraceWide.alt} fallbackTitle="Covered rooftop walkway" />
            </div>
            <figcaption>Covered rooftop pause</figcaption>
          </figure>
        </div>

        <div className="menu-sunday-callout">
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
        <div className="weekly-overview-table" style={{ overflowX: "auto" }}>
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

        <div className="menu-mobile-overview" aria-label="Complete weekly menu">
          {DAYS.map((day) => (
            <article className="menu-mobile-day" key={day}>
              <div className="menu-mobile-day-head">
                <strong>{day}</strong>
                <button type="button" className="text-link" onClick={() => setSelectedDay(day)}>
                  View day
                </button>
              </div>
              <div><span>Breakfast</span><p>{WEEKLY_MENU[day].breakfast}</p></div>
              <div><span>Lunch</span><p>{WEEKLY_MENU[day].lunch}</p></div>
              <div><span>Dinner</span><p>{WEEKLY_MENU[day].dinner}</p></div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
