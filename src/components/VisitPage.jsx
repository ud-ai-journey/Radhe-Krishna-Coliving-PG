import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CONTACT, PROPERTY_LOCATION, ROOMS, formatINR } from "../data/residence";

const STORAGE_KEY = "rk_coliving_inquiries_v1";

function loadInquiries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function VisitPage() {
  const [params] = useSearchParams();
  const initialRoom = params.get("room") || ROOMS[0].slug;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    roomSlug: ROOMS.some((r) => r.slug === initialRoom) ? initialRoom : ROOMS[0].slug,
    wing: "Women’s Wing",
    stayType: "Monthly Stay",
    moveInDate: "",
    visitSlot: "Morning (10:00 AM – 12:30 PM)",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const [savedInquiries, setSavedInquiries] = useState(loadInquiries);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.slug === form.roomSlug) || ROOMS[0],
    [form.roomSlug],
  );

  const monthlyRent = selectedRoom.monthlyRent;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // Ignore storage quota failures
    }
  }, [savedInquiries]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate() {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 12) {
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.moveInDate) {
      next.moveInDate = "Select an approximate move-in date.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const refId = `RK-${String(Date.now()).slice(-6)}`;
    const record = {
      id: refId,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      roomName: selectedRoom.name,
      stayType: form.stayType,
      wing: form.wing,
      moveInDate: form.moveInDate,
      visitSlot: form.visitSlot,
      monthlyRent,
      notes: form.notes.trim(),
    };

    setConfirmation(record);
    setSavedInquiries((prev) => [record, ...prev].slice(0, 5));
    setForm((prev) => ({ ...prev, notes: "" }));
  }

  function removeInquiry(id) {
    setSavedInquiries((prev) => prev.filter((item) => item.id !== id));
    if (confirmation?.id === id) setConfirmation(null);
  }

  return (
    <div className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="kicker">Schedule a walkthrough</span>
            <h1 className="display-title">Book a visit at Radhe Krishna</h1>
            <p className="lead">
              Tour actual available rooms, meet the resident caretaker, and verify Wi-Fi speed and
              food quality in person before putting down a single rupee.
            </p>
          </div>
        </div>

        <div className="detail-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {confirmation && (
              <div className="form-banner-success" role="status" aria-live="polite">
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <strong style={{ fontSize: "1.05rem" }}>
                    Visit request recorded — Ref {confirmation.id}
                  </strong>
                  <span style={{ fontSize: "0.8125rem" }}>{confirmation.createdAt}</span>
                </div>
                <p style={{ fontSize: "0.9375rem", color: "#1d4631" }}>
                  Thank you, {confirmation.fullName}. We have logged your interest in the{" "}
                  <strong>
                    {confirmation.roomName} ({confirmation.stayType})
                  </strong>{" "}
                  for the {confirmation.visitSlot.toLowerCase()} slot. Our resident manager will
                  reach out on <strong>{confirmation.phone}</strong> to confirm your room tour.
                </p>
                <div style={{ fontSize: "0.8125rem", color: "#28583e" }}>
                  Saved locally on this device so you can keep your reference number handy.
                </div>
              </div>
            )}

            <form className="form-card" onSubmit={handleSubmit} noValidate>
              <h2 className="sub-title" style={{ marginBottom: "20px" }}>
                Your visit details
              </h2>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="e.g. Rohan Kulkarni"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="field">
                  <label htmlFor="phone">Mobile number (+91)</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="81218 39933"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="field field-full">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="rohan@company.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="field">
                  <label htmlFor="roomSlug">Room preference</label>
                  <select
                    id="roomSlug"
                    value={form.roomSlug}
                    onChange={(e) => updateField("roomSlug", e.target.value)}
                  >
                    {ROOMS.map((r) => (
                      <option key={r.slug} value={r.slug}>
                        {r.name} — {formatINR(r.monthlyRent)}/mo (AC)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="wing">Preferred wing</label>
                  <select
                    id="wing"
                    value={form.wing}
                    onChange={(e) => updateField("wing", e.target.value)}
                  >
                    <option value="Women’s Wing">Women’s Wing</option>
                    <option value="Men’s Wing">Men’s Wing</option>
                    <option value="Couples / Top Floor Suite">Couples / Top Floor Suite</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="stayType">Stay type</label>
                  <select
                    id="stayType"
                    value={form.stayType}
                    onChange={(e) => updateField("stayType", e.target.value)}
                  >
                    <option value="Monthly Stay">Monthly Stay ({formatINR(selectedRoom.monthlyRent)}/mo)</option>
                    <option value="Daily Stay">Daily Stay (Ask desk for rate)</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="moveInDate">Expected move-in date</label>
                  <input
                    id="moveInDate"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={form.moveInDate}
                    onChange={(e) => updateField("moveInDate", e.target.value)}
                    aria-invalid={Boolean(errors.moveInDate)}
                  />
                  {errors.moveInDate && <span className="field-error">{errors.moveInDate}</span>}
                </div>

                <div className="field field-full">
                  <label htmlFor="visitSlot">Preferred walkthrough slot</label>
                  <select
                    id="visitSlot"
                    value={form.visitSlot}
                    onChange={(e) => updateField("visitSlot", e.target.value)}
                  >
                    <option>Morning (10:00 AM – 12:30 PM)</option>
                    <option>Afternoon (2:00 PM – 4:30 PM)</option>
                    <option>Evening (5:30 PM – 7:45 PM)</option>
                    <option>Video Walkthrough (WhatsApp Call)</option>
                  </select>
                </div>

                <div className="field field-full">
                  <label htmlFor="notes">Notes or questions (optional)</label>
                  <textarea
                    id="notes"
                    placeholder="Tell us about parking needs, short-term stay dates, or specific floor preference."
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                  />
                </div>
              </div>

              <div
                style={{
                  marginTop: "24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <span style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                  No booking fee · Zero brokerage
                </span>
                <button type="submit" className="btn-primary">
                  Confirm Visit Request
                </button>
              </div>
            </form>

            {savedInquiries.length > 0 && (
              <div>
                <h2 className="sub-title" style={{ marginBottom: "14px" }}>
                  Your saved visit requests
                </h2>
                <div className="saved-list">
                  {savedInquiries.map((item) => (
                    <div key={item.id} className="saved-row">
                      <div>
                        <div className="meta-line">
                          <strong style={{ color: "var(--ink)" }}>{item.id}</strong>
                          <span className="meta-sep" aria-hidden="true">·</span>
                          <span>{item.roomName} ({item.stayType || item.acPreference || "Monthly"})</span>
                          <span className="meta-sep" aria-hidden="true">·</span>
                          <span className="tabular">{formatINR(item.monthlyRent)}/mo</span>
                        </div>
                        <p style={{ fontSize: "0.8125rem", color: "var(--ink-muted)", marginTop: "4px" }}>
                          {item.fullName} · Move-in {item.moveInDate} · {item.visitSlot}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="text-link"
                        style={{ fontSize: "0.8125rem" }}
                        onClick={() => removeInquiry(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="sticky-box">
            <div>
              <span className="kicker">Estimated tariff summary</span>
              <h2 className="sub-title" style={{ marginTop: "6px" }}>
                {selectedRoom.name}
              </h2>
              <div style={{ marginTop: "10px", display: "flex", alignItems: "baseline", gap: "8px" }}>
                <span className="section-title tabular">{formatINR(monthlyRent)}</span>
                <span className="price-unit">/ month</span>
              </div>
            </div>

            <div className="spec-list">
              <div className="spec-row">
                <span className="spec-label">Pricing note</span>
                <span className="spec-value">{selectedRoom.priceNote}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">AC &amp; TV</span>
                <span className="spec-value">Included in every room</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Cleaning &amp; RO water</span>
                <span className="spec-value">Daily deep clean · Every floor</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Refundable deposit</span>
                <span className="spec-value">{formatINR(selectedRoom.deposit)}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Brokerage</span>
                <span className="spec-value">₹0</span>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid var(--line)",
                paddingTop: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "0.875rem",
              }}
            >
              <span className="kicker">Direct Residence Desk</span>
              <p style={{ color: "var(--ink)" }}>{CONTACT.address}</p>
              <p className="tabular" style={{ fontWeight: 600 }}>
                {CONTACT.phone} · {CONTACT.phoneAlt}
              </p>
              <p style={{ color: "var(--ink-muted)" }}>{CONTACT.email}</p>
              <p style={{ color: "var(--ink-muted)" }}>{CONTACT.stayOptions}</p>
              <p style={{ color: "var(--ink-muted)" }}>{CONTACT.visitingHours}</p>
              <a
                href={PROPERTY_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                style={{ alignSelf: "flex-start", fontSize: "0.875rem" }}
              >
                Open in Google Maps
              </a>
            </div>

            <Link to={`/rooms/${selectedRoom.slug}`} className="text-link" style={{ alignSelf: "flex-start" }}>
              Inspect room details
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
