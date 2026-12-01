import React, { useState, useEffect, useRef } from "react";

// ✏️ Edit your event details here
const EVENT = {
  title: "Wedding Celebration",
  bride: "Bride Name",
  groom: "Groom Name",
  venue: "Wedding Venue",
  city: "Kadapa, Andhra Pradesh",
  // Put the exact venue name, address or "latitude,longitude" here
  mapQuery: "Kadapa, Andhra Pradesh",
  start: "2026-12-14T10:30:00+05:30",
  end: "2026-12-14T14:00:00+05:30",
};

/* Petals falling at different depths */
const PETALS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 8 + ((i * 7) % 12),
  duration: 9 + ((i * 5) % 9),
  delay: -((i * 13) % 18),
  depth: ((i * 53) % 300) - 200,
}));

export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.3,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--depth": `${p.depth}px`,
          }}
        />
      ))}
    </div>
  );
}

/* 3D tilt that follows the mouse or finger */
export function Tilt({ children, max = 16 }) {
  const ref = useRef(null);

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `rotateX(${-y * max}deg) rotateY(${x * max}deg)`;
  };
  const reset = () => (ref.current.style.transform = "rotateX(0deg) rotateY(0deg)");

  return (
    <div
      className="tilt-area"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      <div className="tilt-inner" ref={ref}>{children}</div>
    </div>
  );
}

/* Large invitation card that flips in 3D */
export function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-wrap">
      <Tilt max={12}>
        <button
          type="button"
          className={`flip-card ${flipped ? "flipped" : ""}`}
          onClick={() => setFlipped(!flipped)}
          aria-label="Flip the invitation card"
        >
          <span className="face face-front" aria-hidden={flipped}>
            <span className="face-border">
              <span className="card-top">॥ श्री गणेशाय नमः ॥</span>
              <span className="card-flower">❀</span>
              <span className="card-subtitle big">TOGETHER WITH THEIR FAMILIES</span>
              <span className="script title">Wedding Invitation</span>
              <span className="card-message">
                With immense joy and happiness, we invite you to celebrate
                the beginning of a beautiful journey.
              </span>
              <span className="couple-names">
                <span>{EVENT.bride}</span>
                <small>&</small>
                <span>{EVENT.groom}</span>
              </span>
            </span>
          </span>
          <span className="face face-back" aria-hidden={!flipped}>
            <span className="face-border">
              <span className="card-divider">✦ ❀ ✦</span>
              <span className="script title">Save the Date</span>
              <span className="event-date">DECEMBER 14, 2026</span>
              <span className="event-time">10:30 AM ONWARDS</span>
              <span className="event-venue">{EVENT.venue}<br />{EVENT.city}</span>
              <span className="card-footer">Your presence will make our day special</span>
            </span>
          </span>
        </button>
      </Tilt>
      <p className="flip-hint">TAP THE CARD TO FLIP ⟲</p>
    </div>
  );
}

/* Live countdown with flipping tiles */
export function Countdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.max(0, new Date(EVENT.start).getTime() - now);
  const units = [
    ["DAYS", Math.floor(left / 86400000)],
    ["HOURS", Math.floor(left / 3600000) % 24],
    ["MINS", Math.floor(left / 60000) % 60],
    ["SECS", Math.floor(left / 1000) % 60],
  ];

  return (
    <section className="extra-section">
      <h3>Counting Down</h3>
      {left === 0 ? (
        <p>The celebration has begun!</p>
      ) : (
        <div className="countdown">
          {units.map(([label, value]) => (
            <div className="count-box" key={label}>
              <strong key={value}>{String(value).padStart(2, "0")}</strong>
              <small>{label}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* Google map, directions and calendar */
export function VenueMap() {
  const q = encodeURIComponent(EVENT.mapQuery);
  const stamp = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const calendar =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(EVENT.title)}` +
    `&dates=${stamp(EVENT.start)}/${stamp(EVENT.end)}` +
    `&location=${encodeURIComponent(`${EVENT.venue}, ${EVENT.city}`)}`;

  return (
    <section className="extra-section">
      <h3>Find the Venue</h3>
      <p>{EVENT.venue}, {EVENT.city}</p>
      <div className="map-frame">
        <iframe
          title="Wedding venue map"
          src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="map-actions">
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer">
          GET DIRECTIONS ↗
        </a>
        <a href={calendar} target="_blank" rel="noreferrer">ADD TO CALENDAR ✦</a>
      </div>
    </section>
  );
}