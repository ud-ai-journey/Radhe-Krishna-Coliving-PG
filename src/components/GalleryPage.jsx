import React from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "../data/residence";
import { GallerySection } from "./GallerySection";

export function GalleryPage() {
  return (
    <div className="section">
      <div className="container">
        <GallerySection
          headingTag="h1"
          kicker="Verified property photos"
          title={`Tour ${CONTACT.brandFull}`}
          lead="All photographs on this page come directly from our property at Plot No. 14/1, Phase-1, TNGO’s Colony, Gachibowli — carefully color-balanced and enhanced for clarity without changing room layouts."
          ctaLink={
            <Link to="/visit" className="btn-primary">
              Schedule an In-Person Visit
            </Link>
          }
        />
      </div>
    </div>
  );
}
