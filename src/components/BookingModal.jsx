import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CONTACT, formatINR } from "../data/residence";
import { WhatsAppIcon } from "./WhatsAppIcon";

const STORAGE_KEY = "rk_coliving_inquiries_v1";
const WHATSAPP_NUMBER = "918121839933";

const SHARING_OPTIONS = [
  {
    id: "single",
    label: "Single Sharing",
    short: "Single",
    rent: 16000,
    note: "Negotiable by suite size",
  },
  {
    id: "double",
    label: "Twin Sharing",
    short: "Twin",
    rent: 11500,
    note: "Two single beds · AC, TV & meals",
  },
  {
    id: "couple",
    label: "Couple Double Sharing",
    short: "Couple",
    rent: 23000,
    note: "One double bed · confirm availability",
  },
  {
    id: "triple",
    label: "Triple Sharing",
    short: "Triple",
    rent: 9000,
    note: "Negotiable",
  },
];

const BookingContext = createContext({
  openBooking: () => {},
  closeBooking: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

function getTodayISO() {
  return new Date().toISOString().split("T")[0];
}

function saveInquiryLocal(record) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...list].slice(0, 8)));
  } catch {
    // Ignore storage quota errors
  }
}

function buildWhatsAppMessage({
  refId,
  fullName,
  phone,
  sharing,
  stayType,
  checkInDate,
  checkOutDate,
  wing,
  roomName,
  notes,
}) {
  const tariffLine =
    stayType === "Monthly Stay"
      ? `${formatINR(sharing.rent)}/month (${sharing.note})`
      : `Daily Stay (please share daily rate for ${sharing.label})`;

  const lines = [
    `Hello ${CONTACT.brandFull},`,
    `I would like to request a room booking / bed reservation.`,
    ``,
    `Reference: ${refId}`,
    `Name: ${fullName}`,
    `Mobile: ${phone}`,
    `Sharing Type: ${sharing.label}${roomName ? ` — ${roomName}` : ""}`,
    `Stay Type: ${stayType}`,
    `Tariff: ${tariffLine}`,
    `Check-in Date: ${checkInDate}`,
    stayType === "Daily Stay" && checkOutDate ? `Check-out Date: ${checkOutDate}` : null,
    `Wing Preference: ${wing}`,
    notes ? `Notes: ${notes}` : null,
    ``,
    `Please confirm availability and visit timing. Thank you!`,
  ].filter((line) => line !== null);

  return lines.join("\n");
}

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [seed, setSeed] = useState({
    sharingType: "double",
    stayType: "Monthly Stay",
    roomName: "",
    wing: "Men’s Wing",
  });

  const openBooking = useCallback((options = {}) => {
    setSeed({
      sharingType: options.sharingType || "double",
      stayType: options.stayType || "Monthly Stay",
      roomName: options.roomName || "",
      wing: options.wing || "Men’s Wing",
    });
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  const ctx = useMemo(() => ({ openBooking, closeBooking }), [openBooking, closeBooking]);

  return (
    <BookingContext.Provider value={ctx}>
      {children}
      {isOpen && <BookingModalDialog seed={seed} onClose={closeBooking} />}
    </BookingContext.Provider>
  );
}

function BookingModalDialog({ seed, onClose }) {
  const today = useMemo(getTodayISO, []);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    sharingType: seed.sharingType,
    stayType: seed.stayType,
    checkInDate: today,
    checkOutDate: "",
    wing: seed.wing,
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showFullForm, setShowFullForm] = useState(false);

  const selectedSharing =
    SHARING_OPTIONS.find((opt) => opt.id === form.sharingType) || SHARING_OPTIONS[1];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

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
    if (!form.checkInDate) {
      next.checkInDate = "Select your move-in / check-in date.";
    }
    if (
      form.stayType === "Daily Stay" &&
      form.checkOutDate &&
      form.checkOutDate < form.checkInDate
    ) {
      next.checkOutDate = "Check-out date must be after check-in date.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function validateQuick() {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 12) {
      next.phone = "Enter a valid 10-digit mobile number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const refId = `RK-${String(Date.now()).slice(-6)}`;
    const message = buildWhatsAppMessage({
      refId,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      sharing: selectedSharing,
      stayType: form.stayType,
      checkInDate: form.checkInDate,
      checkOutDate: form.checkOutDate,
      wing: form.wing,
      roomName: seed.roomName,
      notes: form.notes.trim(),
    });

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    saveInquiryLocal({
      id: refId,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: "WhatsApp Inquiry",
      roomName: seed.roomName || selectedSharing.label,
      stayType: form.stayType,
      wing: form.wing,
      moveInDate: form.checkInDate,
      visitSlot: "WhatsApp Booking Inquiry",
      monthlyRent: selectedSharing.rent,
      notes: form.notes.trim(),
    });

    setSubmitted({ refId, message, whatsappUrl, sharing: selectedSharing });
  }

  function handleQuickSubmit(e) {
    e.preventDefault();
    if (!validateQuick()) return;

    const refId = `RK-${String(Date.now()).slice(-6)}`;
    const message = buildWhatsAppMessage({
      refId,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      sharing: selectedSharing,
      stayType: "Monthly Stay",
      checkInDate: "To confirm",
      checkOutDate: "",
      wing: "To confirm",
      roomName: seed.roomName,
      notes: "Please share current availability and visit timing.",
    });
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    saveInquiryLocal({
      id: refId,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: "WhatsApp Inquiry",
      roomName: seed.roomName || selectedSharing.label,
      stayType: "Monthly Stay",
      wing: "To confirm",
      moveInDate: "To confirm",
      visitSlot: "WhatsApp Booking Inquiry",
      monthlyRent: selectedSharing.rent,
      notes: "Quick mobile enquiry",
    });

    setSubmitted({ refId, message, whatsappUrl, sharing: selectedSharing });
  }

  async function handleCopy() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-brand-head">
            <img
              src="/assets/property/radhe-krishna-logo-transparent.png"
              alt="Radhe Krishna Coliving"
              className="modal-logo-img"
            />
            <div>
              <span className="kicker whatsapp-kicker"><WhatsAppIcon size={15} /> Direct owner enquiry</span>
              <h2 id="booking-modal-title" className="sub-title" style={{ marginTop: "2px" }}>
                Find your room
              </h2>
            </div>
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close booking modal"
          >
            Close
          </button>
        </div>

        <div className="modal-body">
          {submitted ? (
            <div className="modal-success">
              <div className="form-banner-success" role="status" aria-live="polite">
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <strong>Inquiry ready — Ref {submitted.refId}</strong>
                  <span className="tabular">{CONTACT.phone}</span>
                </div>
                <p style={{ fontSize: "0.9375rem", color: "#1d4631" }}>
                  Tap below to send your pre-filled{" "}
                  <strong>{submitted.sharing.label}</strong> reservation details straight to{" "}
                  <strong>Radhe Krishna Co-living PG</strong> on WhatsApp.
                </p>
              </div>

              <pre className="modal-wa-preview">{submitted.message}</pre>

              <div className="modal-actions-row">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon /> Send on WhatsApp ({CONTACT.phone})
                </a>
                <button type="button" className="btn-secondary" onClick={handleCopy}>
                  {copied ? "Copied message" : "Copy message"}
                </button>
              </div>

              <button
                type="button"
                className="text-link"
                style={{ alignSelf: "flex-start", fontSize: "0.875rem" }}
                onClick={() => setSubmitted(null)}
              >
                Edit reservation details
              </button>
            </div>
          ) : (
            <>
              <form
                onSubmit={handleQuickSubmit}
                noValidate
                className={`booking-quick-form${showFullForm ? " is-hidden" : ""}`}
              >
                <div className="booking-quick-intro">
                  <span className="booking-quick-eyebrow">A simple first step</span>
                  <strong>Tell us what feels right.</strong>
                  <span>Choose a room and leave your number. We’ll reply personally on WhatsApp.</span>
                </div>

                <div className="field">
                  <span className="booking-quick-section-label">Choose your room type</span>
                  <div className="sharing-grid sharing-grid-quick" role="radiogroup" aria-label="Room type">
                    {SHARING_OPTIONS.map((opt) => {
                      const active = form.sharingType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`sharing-card${active ? " active" : ""}`}
                          onClick={() => updateField("sharingType", opt.id)}
                        >
                          <span className="sharing-card-title">{opt.id === "couple" ? "Couple double" : `${opt.short} sharing`}</span>
                          <span className="sharing-card-price tabular">{formatINR(opt.rent)}<span>/mo</span></span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="booking-quick-fields">
                  <div className="field">
                    <label htmlFor="bm-quick-name">Your name</label>
                    <input
                      id="bm-quick-name"
                      type="text"
                      placeholder="e.g. Rohan"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="bm-quick-phone">WhatsApp number</label>
                    <div className="booking-phone-shell">
                      <span>+91</span>
                      <input
                        id="bm-quick-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="10-digit mobile"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                      />
                    </div>
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <button type="submit" className="btn-whatsapp booking-quick-submit">
                  <WhatsAppIcon /> Check availability on WhatsApp
                </button>
                <button type="button" className="booking-add-details" onClick={() => setShowFullForm(true)}>
                  Add dates or preferences <span aria-hidden="true">↗</span>
                </button>
              </form>

              <form
                onSubmit={handleSubmit}
                noValidate
                className={`booking-full-form${showFullForm ? " is-visible" : ""}`}
                style={{ display: "flex", flexDirection: "column", gap: "20px" }}
              >
              {/* Sharing Type Selection */}
              <div className="field">
                <span className="modal-label">Select sharing type</span>
                <div className="sharing-grid" role="radiogroup" aria-label="Sharing type">
                  {SHARING_OPTIONS.map((opt) => {
                    const active = form.sharingType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`sharing-card${active ? " active" : ""}`}
                        onClick={() => updateField("sharingType", opt.id)}
                      >
                        <span className="sharing-card-title">{opt.label}</span>
                        <span className="sharing-card-price tabular">
                          {formatINR(opt.rent)}
                          <span>/mo</span>
                        </span>
                        <span className="sharing-card-note">{opt.note}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="bm-name">Full name</label>
                  <input
                    id="bm-name"
                    type="text"
                    placeholder="e.g. Rohan Kulkarni"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="field">
                  <label htmlFor="bm-phone">Mobile number (+91)</label>
                  <input
                    id="bm-phone"
                    type="tel"
                    placeholder="81218 39933"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="field">
                  <label htmlFor="bm-stay">Stay type</label>
                  <select
                    id="bm-stay"
                    value={form.stayType}
                    onChange={(e) => updateField("stayType", e.target.value)}
                  >
                    <option value="Monthly Stay">Monthly Stay</option>
                    <option value="Daily Stay">Daily Stay</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="bm-wing">Preferred wing</label>
                  <select
                    id="bm-wing"
                    value={form.wing}
                    onChange={(e) => updateField("wing", e.target.value)}
                  >
                    <option value="Men’s Wing">Men’s Wing</option>
                    <option value="Women’s Wing">Women’s Wing</option>
                    <option value="Couple / Private Suite">Couple / Private Suite</option>
                  </select>
                </div>

                <div className={`field${form.stayType === "Monthly Stay" ? " field-full" : ""}`}>
                  <label htmlFor="bm-checkin">
                    {form.stayType === "Daily Stay" ? "Check-in date" : "Expected move-in date"}
                  </label>
                  <input
                    id="bm-checkin"
                    type="date"
                    min={today}
                    value={form.checkInDate}
                    onChange={(e) => updateField("checkInDate", e.target.value)}
                    aria-invalid={Boolean(errors.checkInDate)}
                  />
                  {errors.checkInDate && <span className="field-error">{errors.checkInDate}</span>}
                </div>

                {form.stayType === "Daily Stay" && (
                  <div className="field">
                    <label htmlFor="bm-checkout">Check-out date (optional)</label>
                    <input
                      id="bm-checkout"
                      type="date"
                      min={form.checkInDate || today}
                      value={form.checkOutDate}
                      onChange={(e) => updateField("checkOutDate", e.target.value)}
                      aria-invalid={Boolean(errors.checkOutDate)}
                    />
                    {errors.checkOutDate && (
                      <span className="field-error">{errors.checkOutDate}</span>
                    )}
                  </div>
                )}

                <div className="field field-full">
                  <label htmlFor="bm-notes">Notes (optional)</label>
                  <textarea
                    id="bm-notes"
                    placeholder="Suite size preference, arrival time, office lunch box request, or negotiation note."
                    style={{ minHeight: "76px" }}
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer-bar">
                <div style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                  <strong style={{ color: "var(--ink)" }}>{selectedSharing.label}</strong>
                  {" · "}
                  <span className="tabular">
                    {form.stayType === "Monthly Stay"
                      ? `${formatINR(selectedSharing.rent)}/mo`
                      : "Daily rate via WhatsApp"}
                  </span>
                  {" · "}
                  <span>Zero brokerage</span>
                </div>
                <button type="submit" className="btn-whatsapp">
                  <WhatsAppIcon /> Continue to WhatsApp
                </button>
              </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
