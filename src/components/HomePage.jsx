import React from "react";
import { Link } from "react-router-dom";
import { CONTACT, MEDIA, PROPERTY_LOCATION, ROOMS } from "../data/residence";
import { SafeImage } from "./SafeImage";
import { useBooking } from "./BookingModal";

const ROOM_OFFERS = [
  {
    slug: "private-studio",
    name: "Single sharing",
    label: "One resident",
    price: "₹16,000",
    rate: "per month",
    note: "AC · TV · attached bath · work desk",
    image: ROOMS[0].image,
  },
  {
    slug: "executive-twin",
    name: "Twin sharing",
    label: "Two residents · two single beds",
    price: "₹11,500",
    rate: "per person / month",
    note: "AC · TV · meals · no bunk beds",
    image: ROOMS[2].image,
  },
  {
    slug: "couple-double-sharing",
    name: "Couple double sharing",
    label: "Two residents · one double bed",
    price: "₹23,000",
    rate: "per room / month*",
    note: "AC · TV · meals · availability by enquiry",
    image: MEDIA.roomPrivate,
  },
  {
    slug: "comfort-triple",
    name: "Triple sharing",
    label: "Three residents · full-size beds",
    price: "₹9,000",
    rate: "per person / month",
    note: "AC · TV · wardrobes · negotiable tariff",
    image: ROOMS.find((room) => room.slug === "comfort-triple").image,
  },
];

const COMFORTS = [
  {
    image: MEDIA.acAmenity,
    number: "01",
    title: "AC, TV & a real work corner",
    text: "Every room is furnished for a focused workday and a quiet night, with split AC, TV, wardrobe storage, and a practical desk setup.",
  },
  {
    image: MEDIA.roWaterAmenity,
    number: "02",
    title: "RO water on every floor",
    text: "A maintained drinking-water station stays close to the rooms, backed by DG power for the essentials that should never stop.",
  },
  {
    image: MEDIA.diningKitchen,
    number: "03",
    title: "Meals that feel familiar",
    text: "Andhra and North Indian meals, morning office lunch boxes, and a Sunday live dosa counter served in-house.",
  },
];

export function HomePage() {
  const { openBooking } = useBooking();

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <div className="container landing-hero-grid">
          <div className="landing-hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> Monthly PG & co-living in Gachibowli</span>
            <p className="landing-script">Stay well. Live easy.</p>
            <h1 className="landing-hero-title">A better way to <em>stay in Hyderabad.</em></h1>
            <p className="landing-hero-lead">
              A clean, food-inclusive monthly PG beside Ratnadeep — with comfortable rooms, honest food,
              and the everyday reliability that makes long-stay living feel simple.
            </p>
            <div className="landing-hero-actions">
              <button type="button" className="btn-primary" onClick={() => openBooking()}>
                Find your room <span aria-hidden="true">↗</span>
              </button>
              <Link to="/gallery" className="text-link">See the real house</Link>
            </div>
            <div className="landing-hero-proof">
              <div><strong>₹9k</strong><span>from / month</span></div>
              <div><strong>AC</strong><span>in every room</span></div>
              <div><strong>0%</strong><span>brokerage</span></div>
            </div>
          </div>

          <div className="landing-hero-visual" aria-label="Real room and dining photographs">
            <div className="media-box landing-hero-photo">
              <SafeImage src={MEDIA.acAmenity.src} alt={MEDIA.acAmenity.alt} fallbackTitle="Private AC room" eager />
              <span className="landing-photo-label">Private room · AC included</span>
            </div>
            <div className="media-box landing-hero-inset">
              <SafeImage src={MEDIA.propertySignboard.src} alt={MEDIA.propertySignboard.alt} fallbackTitle="Radhe Krishna frontage" />
              <span className="landing-inset-label">Actual street frontage</span>
            </div>
            <div className="landing-hero-caption">
              <span>Radhe Krishna Coliving</span>
              <small>TNGO’s Colony · Gachibowli</small>
            </div>
          </div>
        </div>

        <div className="container landing-trustbar" aria-label="Residence highlights">
          <div><strong><span>01</span> Furnished PG rooms</strong><small>AC · TV · desk · mirror</small></div>
          <div><strong><span>02</span> Home-style meals</strong><small>Andhra · North Indian · lunch box</small></div>
          <div><strong><span>03</span> Everyday essentials</strong><small>RO water · fridge on every floor</small></div>
        </div>
      </section>

      <section className="landing-intro section">
        <div className="container landing-intro-grid">
          <span className="kicker">A calmer kind of coliving</span>
          <div>
            <h2 className="section-title">Everything you need. Nothing that gets in the way.</h2>
            <p className="lead">
              A well-kept monthly PG home for working professionals and research scholars who want a reliable room,
              a good meal, and a location that keeps the rest of Hyderabad within reach.
            </p>
          </div>
        </div>
      </section>

      <section id="rooms-section" className="landing-rooms section section-surface">
        <div className="container">
          <div className="landing-section-head">
            <div>
              <span className="kicker">Choose your way to stay</span>
              <h2 className="section-title">Rooms with room to breathe</h2>
            </div>
            <Link to="/rooms" className="text-link">View all room types ↗</Link>
          </div>

          <div className="landing-room-grid">
            {ROOM_OFFERS.map((room) => (
              <article className="landing-room-card" key={room.slug}>
                <Link to={`/rooms/${room.slug}`} className="media-box landing-room-photo">
                  <SafeImage src={room.image.src} alt={room.image.alt} fallbackTitle={room.name} />
                </Link>
                <div className="landing-room-body">
                  <div className="landing-room-meta"><span>{room.label}</span></div>
                  <h3 className="sub-title"><Link to={`/rooms/${room.slug}`}>{room.name}</Link></h3>
                  <p>{room.note}</p>
                  <div className="landing-room-footer">
                    <div><strong>{room.price}</strong><span>{room.rate}</span></div>
                    <Link to={`/rooms/${room.slug}`} className="text-link">{room.slug === "couple-double-sharing" ? "Enquire ↗" : "Inspect ↗"}</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="landing-room-note">* Couple double sharing is shown at the current two-sharing equivalent. Confirm final availability and rate when you enquire.</p>
        </div>
      </section>

      <section id="amenities-section" className="landing-comforts section">
        <div className="container">
          <div className="landing-section-head landing-section-head-wide">
            <div>
              <span className="kicker">The everyday edit</span>
              <h2 className="section-title">The comforts you notice every day</h2>
            </div>
            <p className="lead">The details are practical by design: cool rooms, clean water, and food that keeps your day moving.</p>
          </div>

          <div className="landing-comfort-grid">
            {COMFORTS.map((comfort) => (
              <article className="landing-comfort-card" key={comfort.number}>
                <div className={`media-box landing-comfort-photo${comfort.number === "01" ? " landing-comfort-photo-ac" : ""}`}>
                  <SafeImage src={comfort.image.src} alt={comfort.image.alt} fallbackTitle={comfort.title} />
                </div>
                <div className="landing-comfort-body">
                  <span className="landing-card-number">{comfort.number}</span>
                  <h3 className="sub-title">{comfort.title}</h3>
                  <p>{comfort.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="landing-inline-link"><Link to="/amenities" className="text-link">See every amenity and house rule ↗</Link></div>
        </div>
      </section>

      <section id="dining-section" className="landing-dining section">
        <div className="container landing-dining-grid">
          <div className="media-box landing-dining-photo">
            <SafeImage src={MEDIA.diningWide.src} alt={MEDIA.diningWide.alt} fallbackTitle="Dining hall" />
          </div>
          <div className="landing-dining-copy">
            <span className="kicker">The Residence Kitchen</span>
              <h2 className="section-title">A table you’ll look forward to.</h2>
            <p className="lead">
              Fresh breakfasts, rotating Andhra and North Indian lunches, office lunch boxes, six-day dinners,
              and a Sunday live dosa counter.
            </p>
            <div className="landing-menu-list">
              <div><span>Breakfast</span><strong>Fresh every morning</strong></div>
              <div><span>Lunch</span><strong>Home-style rotations · office box</strong></div>
              <div><span>Dinner</span><strong>Six days a week · live dosa Sunday</strong></div>
            </div>
            <Link to="/dining" className="text-link">See the weekly menu ↗</Link>
          </div>
        </div>
      </section>

      <section id="location-section" className="landing-arrival section section-surface">
        <div className="container landing-arrival-grid">
          <div className="landing-arrival-copy">
            <span className="kicker">Find the house easily</span>
            <h2 className="section-title">Beside Ratnadeep, in the part of Gachibowli that works.</h2>
            <p className="lead">Save the pin, look for the Radhe Krishna Stay frontage, and arrive without guesswork.</p>
            <div className="landing-address"><strong>Plot No. 14/1</strong><span>{CONTACT.address}</span></div>
            <div className="landing-arrival-actions">
              <a href={PROPERTY_LOCATION.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">Get directions ↗</a>
              <Link to="/location" className="text-link">Explore the commute guide</Link>
            </div>
          </div>
          <div className="landing-arrival-photos">
            <div className="media-box landing-arrival-main-photo"><SafeImage src={MEDIA.propertyBuilding.src} alt={MEDIA.propertyBuilding.alt} fallbackTitle="Radhe Krishna building frontage" /></div>
            <div className="media-box landing-arrival-small-photo"><SafeImage src={MEDIA.signboardClose.src} alt={MEDIA.signboardClose.alt} fallbackTitle="Radhe Krishna Stay signboard" /></div>
          </div>
        </div>
      </section>

      <section className="landing-final section">
        <div className="container">
          <div className="landing-final-band">
            <div>
              <span className="kicker">Come see it for yourself</span>
              <h2 className="section-title">A good room is easier to choose in person.</h2>
              <p>Visit daily between 9:00 AM and 8:00 PM IST. Check the room, meet the caretaker, and taste lunch with zero obligation.</p>
            </div>
            <button type="button" className="btn-light" onClick={() => openBooking()}>Book a walkthrough ↗</button>
          </div>
        </div>
      </section>
    </main>
  );
}
