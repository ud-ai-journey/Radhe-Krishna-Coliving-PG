import { useEffect } from "react";
import { CONTACT, FAQS, MEDIA, PROPERTY_LOCATION } from "../data/residence";

export const SITE_URL = "https://radhe-krishna-coliving-pg.vercel.app";

const absoluteUrl = (path) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

const pageMeta = {
  "/": {
    title: "Radhe Krishna Coliving PG in Gachibowli | Rooms, Meals & Zero Brokerage",
    description:
      "Monthly PG and co-living rooms in Gachibowli, Hyderabad with AC, TV, work desks, large mirrors, daily cleaning, RO water, a shared fridge on every floor, home-style meals and zero brokerage.",
    image: "/assets/property/og-image.png?v=2",
  },
  "/rooms": {
    title: "PG Room Tariffs in Gachibowli | Single, Twin, Couple & Triple Sharing",
    description:
      "Compare single sharing, twin sharing, couple double sharing and triple sharing rooms at Radhe Krishna Coliving PG in Gachibowli, Hyderabad.",
    image: MEDIA.roomPrivate.src,
  },
  "/amenities": {
    title: "PG Amenities in Gachibowli | AC, RO Water, Meals & Housekeeping",
    description:
      "Explore monthly PG amenities: AC, TV, work desks, large mirrors, daily deep cleaning, RO water and a shared fridge on every floor, DG backup, meals, laundry and CCTV.",
    image: MEDIA.acAmenity.src,
  },
  "/dining": {
    title: "PG Food & Weekly Menu in Gachibowli | Radhe Krishna Coliving",
    description:
      "See the weekly breakfast, Andhra and North Indian lunch, office lunch box and dinner menu at Radhe Krishna Coliving PG in Gachibowli.",
    image: MEDIA.diningWide.src,
  },
  "/location": {
    title: "Radhe Krishna Coliving PG Location | Beside Ratnadeep, Gachibowli",
    description:
      "Find Radhe Krishna Coliving PG at Plot No. 14/1 beside Ratnadeep in Phase-1, TNGO’s Colony, Gachibowli, Hyderabad, with directions to nearby IT parks and campuses.",
    image: MEDIA.propertyBuilding.src,
  },
  "/gallery": {
    title: "Radhe Krishna Coliving PG Photos | Rooms, Dining & Amenities",
    description:
      "View real property photos of rooms, dining, corridors, rooftop laundry, water stations, common areas and the Radhe Krishna frontage in Gachibowli.",
    image: MEDIA.roomPrivate.src,
  },
  "/visit": {
    title: "Schedule a PG Room Visit in Gachibowli | Radhe Krishna Coliving",
    description:
      "Schedule a monthly PG room walkthrough in Gachibowli. Inspect an available room, verify the food and meet the resident caretaker before booking.",
    image: MEDIA.propertyBuilding.src,
  },
};

function upsertMeta(attribute, value, content) {
  let element = document.head.querySelector(`meta[${attribute}="${value}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function getRoomMeta(room) {
  return {
    title: `${room.name} in Gachibowli | ₹${room.monthlyRent.toLocaleString("en-IN")}/month | Radhe Krishna Coliving`,
    description: `${room.name} at Radhe Krishna Coliving PG in Gachibowli: ${room.occupancy} ${room.occupancy === 1 ? "resident" : "residents"}, AC, TV, daily cleaning, RO water, meals and an attached bath. Enquire for current availability.`,
    image: room.image.src,
  };
}

function businessSchema() {
  return {
    "@type": "LodgingBusiness",
    "@id": `${SITE_URL}/#business`,
    name: CONTACT.brandFull,
    alternateName: CONTACT.signboardName,
    description: "Monthly PG and co-living residence in Gachibowli with AC rooms, home-style meals, work desks, large mirrors, RO water and a shared fridge on every floor.",
    url: SITE_URL,
    telephone: CONTACT.phone.replace(/\s/g, ""),
    email: CONTACT.email,
    priceRange: "₹9,000–₹23,000/month",
    image: [
      absoluteUrl(MEDIA.roomPrivate.src),
      absoluteUrl(MEDIA.diningWide.src),
      absoluteUrl(MEDIA.propertyBuilding.src),
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 14/1, Beside Ratnadeep, Phase-1, TNGO’s Colony",
      addressLocality: "Gachibowli",
      addressRegion: "Telangana",
      postalCode: "500032",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: PROPERTY_LOCATION.lat,
      longitude: PROPERTY_LOCATION.lng,
    },
    hasMap: PROPERTY_LOCATION.googleMapsUrl,
    areaServed: ["Gachibowli", "Financial District", "Raidurg", "Hyderabad"],
    amenityFeature: [
      "AC in every room",
      "Wall-mounted TV",
      "Work desk in every room",
      "Large mirror in every room",
      "Daily deep room cleaning",
      "RO water filter on every floor",
      "Shared refrigerator on every floor",
      "Home-style meals",
      "Morning office lunch box",
      "DG power backup",
      "Rooftop laundry",
      "CCTV and lift access",
    ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  };
}

function breadcrumbSchema(pathname, room) {
  const items = [{ name: "Home", item: SITE_URL }];
  if (room) {
    items.push({ name: "Rooms & Tariff", item: absoluteUrl("/rooms") });
    items.push({ name: room.name, item: absoluteUrl(pathname) });
  } else if (pathname !== "/") {
    const names = {
      "/rooms": "Rooms & Tariff",
      "/amenities": "Amenities & Policies",
      "/dining": "Kitchen & Weekly Menu",
      "/location": "Location & Commute",
      "/gallery": "Photo Gallery",
      "/visit": "Schedule a Visit",
    };
    items.push({ name: names[pathname] || "Radhe Krishna Coliving PG", item: absoluteUrl(pathname) });
  }
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function Seo({ pathname, room }) {
  useEffect(() => {
    const meta = room ? getRoomMeta(room) : pageMeta[pathname] || pageMeta["/"];
    const canonical = absoluteUrl(pathname);
    const image = absoluteUrl(meta.image || "/assets/property/og-image.png");

    document.title = meta.title;
    document.documentElement.lang = "en-IN";
    upsertLink("canonical", canonical);

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    upsertMeta("name", "author", CONTACT.brandFull);
    upsertMeta("name", "geo.region", "IN-TG");
    upsertMeta("name", "geo.placename", "Gachibowli, Hyderabad");
    upsertMeta("name", "geo.position", `${PROPERTY_LOCATION.lat};${PROPERTY_LOCATION.lng}`);
    upsertMeta("name", "ICBM", `${PROPERTY_LOCATION.lat}, ${PROPERTY_LOCATION.lng}`);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", CONTACT.brandFull);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:alt", meta.title);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", image);

    const graph = [
      businessSchema(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: CONTACT.brandFull,
        publisher: { "@id": `${SITE_URL}/#business` },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: meta.title,
        description: meta.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        primaryImageOfPage: image,
        inLanguage: "en-IN",
      },
      breadcrumbSchema(pathname, room),
    ];

    if (pathname === "/amenities") {
      graph.push({
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      });
    }

    if (room) {
      graph.push({
        "@type": "Product",
        "@id": `${canonical}#room`,
        name: `${room.name} at ${CONTACT.brandFull}`,
        description: room.summary,
        image: absoluteUrl(room.image.src),
        brand: { "@type": "Brand", name: CONTACT.brandFull },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: room.monthlyRent,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: room.monthlyRent,
            priceCurrency: "INR",
            unitText: "MONTH",
          },
          availability: "https://schema.org/InStock",
          url: canonical,
          seller: { "@id": `${SITE_URL}/#business` },
        },
      });
    }

    let script = document.getElementById("rk-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "rk-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  }, [pathname, room]);

  return null;
}
