import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { APIProvider } from "@vis.gl/react-google-maps";
import "@fontsource-variable/syne";
import "@fontsource-variable/dm-sans";
import "@fontsource/allura";
import "./styles/theme.css";

import { Header, Footer } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { RoomsPage } from "./components/RoomsPage";
import { RoomDetailPage } from "./components/RoomDetailPage";
import { AmenitiesPage } from "./components/AmenitiesPage";
import { DiningPage } from "./components/DiningPage";
import { LocationPage } from "./components/LocationPage";
import { VisitPage } from "./components/VisitPage";
import { GalleryPage } from "./components/GalleryPage";
import { BookingProvider } from "./components/BookingModal";
import { CONTACT, ROOMS } from "./data/residence";

// Register global Google Maps quota/auth listeners before React renders
window.gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
};
const origConsoleError = console.error;
console.error = (...args) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(" ");
  if (msg.includes("OverQuotaMapError") || msg.includes("QuotaExceededError")) {
    window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
  }
};

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const ROUTE_TITLES = {
  "/": `${CONTACT.brandFull} — Gachibowli, Hyderabad`,
  "/rooms": `Rooms & Tariff — ${CONTACT.brandFull}`,
  "/amenities": `Amenities & Policies — ${CONTACT.brandFull}`,
  "/dining": `Kitchen & Weekly Menu — ${CONTACT.brandFull}`,
  "/location": `Location & Commute — ${CONTACT.brandFull}`,
  "/gallery": `Photo Gallery — ${CONTACT.brandFull}`,
  "/visit": `Schedule a Visit — ${CONTACT.brandFull}`,
};

function App() {
  const { pathname, hash } = useLocation();
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", onQuota);
    return () => window.removeEventListener("gmp-quota-exceeded", onQuota);
  }, []);

  useEffect(() => {
    const clean = pathname.replace(/\/+$/, "") || "/";
    const matchedRoom = ROOMS.find((r) => `/rooms/${r.slug}` === clean);
    document.title = matchedRoom
      ? `${matchedRoom.name} — ${CONTACT.brandFull}`
      : ROUTE_TITLES[clean] || CONTACT.brandFull;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {quotaExceeded && (
        <div className="gmp-quota-banner" role="alert">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:slug" element={<RoomDetailPage />} />
          <Route path="/amenities" element={<AmenitiesPage />} />
          <Route path="/dining" element={<DiningPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/visit" element={<VisitPage />} />
          <Route path="/reservations" element={<VisitPage />} />
          <Route path="/contact" element={<VisitPage />} />
          <Route
            path="*"
            element={
              <div className="section">
                <div className="container" style={{ maxWidth: "600px" }}>
                  <span className="kicker">404</span>
                  <h1 className="section-title" style={{ marginBlock: "12px" }}>
                    Page not found
                  </h1>
                  <p className="lead" style={{ marginBottom: "24px" }}>
                    The link you followed may have moved. Head back to explore rooms and visit
                    bookings at {CONTACT.brandFull}.
                  </p>
                  <Link to="/" className="btn-primary">
                    Return to Home
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

const rootTree = (
  <BrowserRouter>
    <BookingProvider>
      <App />
    </BookingProvider>
  </BrowserRouter>
);

createRoot(document.getElementById("root")).render(
  MAPS_API_KEY ? (
    <APIProvider
      apiKey={MAPS_API_KEY}
      language="en"
      region="IN"
      libraries={["marker"]}
    >
      {rootTree}
    </APIProvider>
  ) : (
    rootTree
  ),
);
