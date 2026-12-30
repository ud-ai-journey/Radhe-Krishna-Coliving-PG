import React, { useEffect, useRef, useState } from "react";
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { CONTACT, MEDIA, PROPERTY_LOCATION } from "../data/residence";

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const ATTRIBUTION_IDS = ["gmp_mcp_codeassist_v1_aistudio"];

function notifyQuotaError(err) {
  const msg = String(err?.message || err || "");
  const code = err?.code || err?.status;
  if (
    code === 429 ||
    code === "RESOURCE_EXHAUSTED" ||
    code === "OVER_QUERY_LIMIT" ||
    msg.includes("RESOURCE_EXHAUSTED") ||
    msg.includes("OverQuotaMapError") ||
    msg.includes("QuotaExceededError") ||
    msg.includes("429")
  ) {
    window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
  }
}

function formatDuration(durationMillis) {
  const mins = Math.max(1, Math.round(durationMillis / 60000));
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hrs} hr ${rem} min` : `${hrs} hr`;
}

function RouteOverlay({ destinationQuery, travelMode, onResult }) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const polylinesRef = useRef([]);
  const lastFetchedKeyRef = useRef(null);
  const inFlightRef = useRef(null);
  const onResultRef = useRef(onResult);

  useEffect(() => {
    onResultRef.current = onResult;
  });

  useEffect(() => {
    if (!destinationQuery || !routesLib || !map) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      if (!destinationQuery) {
        lastFetchedKeyRef.current = null;
        inFlightRef.current = null;
        onResultRef.current?.({ loading: false, error: null, details: null });
      }
      return;
    }

    const originKey = `${PROPERTY_LOCATION.lat},${PROPERTY_LOCATION.lng}`;
    const requestKey = `${originKey}->${destinationQuery}:${travelMode}`;

    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      activePromise = routesLib.Route.computeRoutes({
        origin: { lat: PROPERTY_LOCATION.lat, lng: PROPERTY_LOCATION.lng },
        destination: destinationQuery,
        travelMode,
        fields: ["path", "distanceMeters", "durationMillis", "viewport"],
      });
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    onResultRef.current?.({ loading: true, error: null, details: null });

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onResultRef.current?.({
            loading: false,
            error: "No route returned for this destination.",
            details: null,
          });
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline) => {
          polyline.setOptions({
            strokeColor: "#0e4d54",
            strokeWeight: 5,
            strokeOpacity: 0.9,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 48);
        }

        onResultRef.current?.({
          loading: false,
          error: null,
          details: {
            distanceKm: ((primaryRoute.distanceMeters ?? 0) / 1000).toFixed(1),
            durationText: formatDuration(primaryRoute.durationMillis ?? 0),
          },
        });
      })
      .catch((err) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        notifyQuotaError(err);
        onResultRef.current?.({
          loading: false,
          error: "Could not calculate live route right now. You can open directions directly in Google Maps.",
          details: null,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, destinationQuery, travelMode]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

function PropertyMarker() {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: PROPERTY_LOCATION.lat, lng: PROPERTY_LOCATION.lng }}
        title={CONTACT.brandFull}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#0e4d54"
          borderColor="#ffffff"
          glyphColor="#f7f7f4"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div style={{ padding: "4px 2px", color: "#161b1a", lineHeight: 1.45 }}>
            <strong style={{ display: "block", fontSize: "0.95rem", marginBottom: "4px" }}>
              {CONTACT.brandFull}
            </strong>
            <span style={{ display: "block", fontSize: "0.8rem", color: "#4b5552", marginBottom: "8px" }}>
              {CONTACT.address}
            </span>
            <a
              href={PROPERTY_LOCATION.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "#0e4d54",
                textDecoration: "underline",
              }}
            >
              Get directions on Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ResidenceMap({
  destinationQuery = "",
  destinationLabel = "",
  travelMode = "DRIVING",
  onRouteStatus,
  height = 420,
}) {
  if (!MAPS_API_KEY) {
    return (
      <div
        className="map-fallback-box"
        style={{ height: `${height}px` }}
      >
        <img
          className="map-fallback-image"
          src={MEDIA.viewTngoJunction.src}
          alt="The Gachibowli road junction near Radhe Krishna Co-living PG"
        />
        <div className="map-fallback-scrim" />
        <div style={{ maxWidth: "420px", textAlign: "center", display: "flex", flexDirection: "column", gap: "12px" }}>
          <strong className="sub-title">{CONTACT.brandFull}</strong>
          <p style={{ fontSize: "0.9rem", color: "var(--ink-muted)" }}>
            {CONTACT.address}
          </p>
          <p className="tabular" style={{ fontSize: "0.8125rem", color: "var(--ink-subtle)" }}>
            Coordinates: {PROPERTY_LOCATION.lat}, {PROPERTY_LOCATION.lng}
          </p>
          <div>
            <a
              href={PROPERTY_LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="map-frame" style={{ height: `${height}px` }}>
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: PROPERTY_LOCATION.lat, lng: PROPERTY_LOCATION.lng }}
        defaultZoom={15}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        style={{ width: "100%", height: "100%" }}
      >
        <PropertyMarker />
        {destinationQuery && (
          <RouteOverlay
            destinationQuery={destinationQuery}
            travelMode={travelMode}
            onResult={(status) => onRouteStatus?.(status, destinationLabel)}
          />
        )}
      </GoogleMap>
    </div>
  );
}
