import React from "react";
import { Link } from "react-router-dom";
import { AMENITIES, FAQS, HOUSE_POLICIES } from "../data/residence";
import { SafeImage } from "./SafeImage";

export function AmenitiesPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="kicker">Amenities &amp; house standards</span>
            <h1 className="display-title">Built for predictable, comfortable days</h1>
            <p className="lead">
              Every service listed below is managed in-house by our resident staff — no third-party
              ticketing delays or surprise maintenance add-ons.
            </p>
          </div>
          <Link to="/visit" className="btn-primary">
            Schedule a Walkthrough
          </Link>
        </div>

        <div className="bento-grid" style={{ marginBottom: "72px" }}>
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
                <h2 className="sub-title">{item.title}</h2>
                <p style={{ fontSize: "0.9375rem", color: "var(--ink-muted)", lineHeight: 1.6 }}>
                  {item.description}
                </p>
                <div className="bento-detail">{item.detail}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="section-head" style={{ marginBottom: "24px" }}>
          <div className="section-head-copy">
            <span className="kicker">House policies</span>
            <h2 className="section-title">Fair, straightforward residency rules</h2>
          </div>
        </div>
        <div className="policy-grid" style={{ marginBottom: "72px" }}>
          {HOUSE_POLICIES.map((p) => (
            <div key={p.item} className="policy-row">
              <span className="policy-key">{p.item}</span>
              <span className="policy-val">{p.value}</span>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: "880px" }}>
          <div className="section-head" style={{ marginBottom: "20px" }}>
            <h2 className="section-title">Frequently asked questions</h2>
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
      </div>
    </div>
  );
}
