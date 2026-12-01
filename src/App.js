import React, { useState, useEffect, useRef } from "react";
//import weddingMusic from "./wedding_music.mp3";
import weddingMusic from "./weddingmusic2.mpeg";

// ✏️ Edit your invitation details here
const EVENT = {
  bride: "Dr. Shaik Minhaz Fathima",
  brideDegree: "M.B.B.S.",
  groom: "Dr. Khaji Syed Dada Peer",
  groomDegree: "M.B.B.S.",
  start: "2026-12-20T11:30:00+05:30", // Nikah: used for the countdown
};

const SHUKRANA = { date: "Saturday, 19th December 2026", time: "9:00 PM" };

// The card gives no end times, so "end" (for the calendar) assumes 2 hours.
// For an exact map pin, set mapQuery to "latitude,longitude".
const CEREMONIES = [
  {
    name: "Nikah",
    date: "Sunday, 20th December 2026",
    time: "11:30 AM",
    venue: "DSR Paradise Function Hall",
    address: "Tirupati By-Pass Road, Opp: Jio Petrol Bunk, Bachumpalli, Kadapa",
    mapQuery: "DSR Paradise Function Hall, Tirupati Bypass Road, Bachumpalli, Kadapa",
    start: "2026-12-20T11:30:00+05:30",
    end: "2026-12-20T13:30:00+05:30",
  },
  {
    name: "Valima Lunch",
    date: "Tuesday, 22nd December 2026",
    time: "1:00 PM",
    venue: "P.N.R. Function Hall",
    address: "Bathalapuram Road, B. Kotha Kota, Annamayya Dist.",
    mapQuery: "P.N.R. Function Hall, Bathalapuram Road, B. Kothakota, Annamayya",
    start: "2026-12-22T13:00:00+05:30",
    end: "2026-12-22T15:00:00+05:30",
  },
];

const HOST_PHONES = ["6301427686", "9059444638"];

const BISMILLAH = "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";

/* Illustrated groom */
function Groom() {
  return (
    <svg viewBox="0 0 120 230" aria-hidden="true">
      <ellipse cx="60" cy="222" rx="40" ry="6" fill="#000" opacity="0.12" />
      <path d="M45 175 h13 v42 h-13 Z M63 175 h13 v42 h-13 Z" fill="#e9dcc0" />
      <path d="M42 214 h17 v8 h-22 q0 -8 5 -8 Z M61 214 h17 q5 0 5 8 h-22 Z" fill="#6b3d1e" />
      <path d="M38 82 Q60 72 82 82 L90 186 Q60 196 30 186 Z" fill="#f4ead2" stroke="#c6a15b" strokeWidth="1.5" />
      <path d="M39 86 Q22 112 27 142 L37 142 Q37 118 46 102 Z M81 86 Q98 112 93 142 L83 142 Q83 118 74 102 Z" fill="#efe2c4" stroke="#c6a15b" />
      <circle cx="32" cy="147" r="6" fill="#d9a27c" />
      <circle cx="88" cy="147" r="6" fill="#d9a27c" />
      <path d="M43 80 L56 78 L74 180 L61 183 Z" fill="#7a1740" />
      <path d="M60 80 V190" stroke="#c6a15b" strokeWidth="1.5" />
      {[94, 108, 122, 136].map((y) => <circle key={y} cx="60" cy={y} r="2.2" fill="#c6a15b" />)}
      <rect x="53" y="66" width="14" height="14" rx="5" fill="#c98f6b" />
      <circle cx="60" cy="48" r="23" fill="#d9a27c" />
      <path d="M38 50 Q40 77 60 77 Q80 77 82 50 Q77 62 70 61 Q60 56 50 61 Q43 62 38 50 Z" fill="#2b1a14" />
      <path d="M51 63 Q60 70 69 63" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M47 48 q4 -4 8 0 M65 48 q4 -4 8 0" stroke="#2b1a14" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M36 40 Q34 8 60 8 Q86 8 84 40 Q60 28 36 40 Z" fill="#fffaf0" stroke="#c6a15b" strokeWidth="1.5" />
      <path d="M38 32 Q60 20 82 32 M42 22 Q60 12 78 22" stroke="#c6a15b" strokeWidth="1.2" fill="none" />
      <circle cx="60" cy="22" r="4" fill="#7a1740" stroke="#c6a15b" />
    </svg>
  );
}

/* Illustrated bride */
function Bride() {
  return (
    <svg viewBox="0 0 120 230" aria-hidden="true">
      <ellipse cx="60" cy="222" rx="46" ry="6" fill="#000" opacity="0.12" />
      <path d="M42 92 Q60 84 78 92 L108 216 Q60 232 12 216 Z" fill="#a3244f" />
      <path d="M16 202 Q60 218 104 202 L108 216 Q60 232 12 216 Z" fill="#d9b457" />
      <path d="M60 130 L48 214 M60 130 L72 214 M52 130 L28 208 M68 130 L92 208" stroke="#e8c876" strokeWidth="1" opacity="0.7" />
      <path d="M30 52 Q30 14 60 14 Q90 14 90 52 Q90 76 103 116 Q82 108 74 94 Q60 108 46 94 Q38 108 17 116 Q30 76 30 52 Z" fill="#f7d9d3" stroke="#c6a15b" strokeWidth="1.6" />
      <ellipse cx="60" cy="52" rx="20" ry="23" fill="#eab592" />
      <path d="M40 46 Q44 28 60 28 Q76 28 80 46 Q68 36 60 36 Q52 36 40 46 Z" fill="#fff4ef" />
      <path d="M40 43 Q60 24 80 43" stroke="#d9b457" strokeWidth="2" fill="none" />
      <circle cx="60" cy="34" r="3.5" fill="#d9b457" />
      <path d="M47 52 q5 -5 9 0 M64 52 q5 -5 9 0" stroke="#3a1d14" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M52 64 Q60 71 68 64" stroke="#a3244f" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="47" cy="61" r="4" fill="#e8827e" opacity="0.5" />
      <circle cx="73" cy="61" r="4" fill="#e8827e" opacity="0.5" />
      <path d="M42 100 Q38 122 54 132 M78 100 Q82 122 66 132" stroke="#8c1c42" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M60 134 v18" stroke="#2f7a4b" strokeWidth="4" />
      {[[52, 128], [68, 128], [60, 120], [60, 133]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="7.5" fill="#e0526f" />
          <circle cx={x} cy={y} r="3" fill="#ffd1d9" />
        </g>
      ))}
    </svg>
  );
}

/* The couple standing together, used inside the invitation */
function CoupleArt() {
  return (
    <div className="pk-together" role="img" aria-label="Bride and groom">
      <Bride />
      <span className="pk-heart">♥</span>
      <Groom />
    </div>
  );
}

/* Drag the bride to the groom, then let go */
function DragCouple({ opening, onMeet }) {
  const girlRef = useRef(null);
  const boyRef = useRef(null);
  const drag = useRef(null);
  const [x, setX] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const ready = progress >= 0.8;

  // How far the bride must travel to stand beside the groom
  const distance = () =>
    boyRef.current.offsetLeft - girlRef.current.offsetLeft - girlRef.current.offsetWidth * 0.82;

  const meet = () => {
    setX(distance());
    setProgress(1);
    onMeet();
  };

  const start = (e) => {
    if (opening || e.button > 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startX: e.clientX, max: distance(), progress: 0 };
    setDragging(true);
  };

  const move = (e) => {
    if (!drag.current) return;
    const { startX, max } = drag.current;
    const next = Math.min(max, Math.max(0, e.clientX - startX));
    drag.current.progress = next / max;
    setX(next);
    setProgress(next / max);
  };

  const reset = () => {
    drag.current = null;
    setDragging(false);
    setX(0);
    setProgress(0);
  };

  // Opening on release lets phones play the music
  const end = () => {
    if (!drag.current) return;
    const reached = drag.current.progress >= 0.8;
    drag.current = null;
    setDragging(false);
    if (reached) meet();
    else reset();
  };

  return (
    <div className={`pk-drag ${opening ? "is-met" : ""}`}>
      <div className="pk-stage">
        <span
          className="pk-heart"
          style={{ opacity: 0.2 + progress * 0.8, transform: `translateX(-50%) scale(${0.7 + progress * 0.8})` }}
        >
          ♥
        </span>
        <button
          type="button"
          ref={girlRef}
          className={`pk-person pk-girl ${dragging ? "is-dragging" : ""}`}
          style={{ transform: `translateX(${x}px)` }}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={reset}
          onClick={(e) => e.detail === 0 && !opening && meet()} // keyboard: Enter or Space
          aria-label="Drag the bride to the groom to open the invitation. Keyboard users can press Enter."
        >
          <Bride />
        </button>
        <div className="pk-person pk-boy" ref={boyRef}>
          <Groom />
        </div>
      </div>
      <div className="pk-track">
        <span style={{ width: `${progress * 100}%` }} />
      </div>
      <p className="pk-drag-hint" aria-live="polite">
        {opening ? "TOGETHER FOREVER ♥" : ready ? "LET GO TO OPEN ♥" : "DRAG THE BRIDE TO THE GROOM →"}
      </p>
    </div>
  );
}

/* Rose petals drifting down */
const FALLING = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  width: 11 + ((i * 7) % 10),
  duration: 11 + ((i * 5) % 9),
  delay: -((i * 13) % 18),
}));

function FallingPetals() {
  return (
    <div className="pk-falling" aria-hidden="true">
      {FALLING.map((f, i) => (
        <svg
          key={i}
          viewBox="0 0 20 26"
          style={{
            left: `${f.left}%`,
            width: f.width,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          <path d="M10 25 C -4 16 0 1 7 2 Q 10 5 13 2 C 20 1 24 16 10 25 Z" fill={i % 2 ? "#e0526f" : "#f08aa0"} />
        </svg>
      ))}
    </div>
  );
}

/* Cover: the couple meet, then two doors swing open */
function Cover({ opening, onOpen }) {
  return (
    <div className={`pk-cover ${opening ? "is-opening" : ""}`}>
      <div className="pk-door pk-door-left" />
      <div className="pk-door pk-door-right" />
      <div className="pk-cover-content">
        <div className="pk-arch">
          <p className="pk-arabic" lang="ar" dir="rtl">{BISMILLAH}</p>
          <p className="pk-caps">NIKAH INVITATION</p>
          <h1 className="pk-script pk-cover-names">
            <span>{EVENT.bride}</span>
            <small>&amp;</small>
            <span>{EVENT.groom}</span>
          </h1>
          <p className="pk-cover-date">20 DECEMBER 2026</p>
          <DragCouple opening={opening} onMeet={onOpen} />
        </div>
      </div>
    </div>
  );
}

/* Live countdown with flipping tiles */
function Countdown() {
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
    <section className="pk-section">
      <h3>Counting Down to the Nikah</h3>
      {left === 0 ? (
        <p>The celebration has begun!</p>
      ) : (
        <div className="pk-countdown">
          {units.map(([label, value]) => (
            <div className="pk-count" key={label}>
              <strong key={value}>{String(value).padStart(2, "0")}</strong>
              <small>{label}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* One section per ceremony: details, map, directions and calendar */
function Ceremony({ item }) {
  const q = encodeURIComponent(item.mapQuery);
  const stamp = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const title = `${item.name}: ${EVENT.bride} & ${EVENT.groom}`;
  const calendar =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${stamp(item.start)}/${stamp(item.end)}` +
    `&location=${encodeURIComponent(`${item.venue}, ${item.address}`)}`;

  return (
    <section className="pk-section">
      <h3>{item.name}</h3>
      <p className="pk-when">{item.date}<br />at {item.time}</p>
      <p className="pk-venue">{item.venue}</p>
      <p>{item.address}</p>
      <div className="pk-map">
        <iframe
          title={`${item.name} venue map`}
          src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="pk-actions">
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer">
          GET DIRECTIONS ↗
        </a>
        <a href={calendar} target="_blank" rel="noreferrer">ADD TO CALENDAR ✦</a>
      </div>
    </section>
  );
}

/* All styles for the page. Change the colours here. */
const STYLES = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Great+Vibes&family=Amiri&display=swap");

.pk-page {
  --wine: #5a0f2e;
  --wine-dark: #2e0617;
  --ivory: #fbf5ea;
  --gold: #c6a15b;
  --gold-light: #ecd59a;
  --ink: #4a1a2c;
  min-height: 100vh; background: radial-gradient(circle at 50% 0, var(--wine), var(--wine-dark) 75%);
  color: var(--ink); font-family: "Cormorant Garamond", Georgia, serif; text-align: center;
}
body { margin: 0; background: #2e0617; }
.pk-page, .pk-page * { box-sizing: border-box; }
.pk-page p, .pk-page h1, .pk-page h2, .pk-page h3 { margin: 0; }
.pk-caps { font-size: 13px; font-weight: 700; letter-spacing: .2em; line-height: 1.6; }
.pk-script { font-family: "Great Vibes", cursive; font-weight: 400; line-height: 1.2; }
.pk-page button:focus-visible, .pk-page a:focus-visible { outline: 3px solid var(--gold-light); outline-offset: 4px; }

/* Cover */
.pk-cover { position: fixed; inset: 0; z-index: 20; overflow: hidden; perspective: 1800px; }
.pk-door {
  position: absolute; top: 0; bottom: 0; width: 50.2%;
  background-color: var(--wine-dark);
  background-image: radial-gradient(circle, rgba(236,213,154,.16) 1.2px, transparent 1.8px), linear-gradient(var(--wine), var(--wine-dark));
  background-size: 22px 22px, 100% 100%;
  transition: transform 3.2s cubic-bezier(.6,0,.3,1) 2.1s, opacity 1.2s ease 4.1s;
}
.pk-door-left { left: 0; transform-origin: left center; box-shadow: inset -1px 0 rgba(198,161,91,.35); }
.pk-door-right { right: 0; transform-origin: right center; }
.pk-cover-content { position: absolute; inset: 0; display: flex; overflow-y: auto; padding: 16px; transition: opacity 1.1s ease 1.2s, transform 1.3s ease 1.2s; }
.pk-arch {
  margin: auto; width: min(100%, 430px); display: flex; flex-direction: column; align-items: center; gap: clamp(6px, 1.5vh, 14px);
  padding: clamp(28px, 5vh, 52px) 22px clamp(22px, 3.5vh, 34px);
  background: var(--ivory); border-radius: 215px 215px 20px 20px;
  box-shadow: inset 0 0 0 1px var(--gold), inset 0 0 0 7px var(--ivory), inset 0 0 0 8px var(--gold), 0 30px 70px rgba(0,0,0,.5);
}
.pk-cover-names { font-size: clamp(29px, min(8vw, 5.4vh), 44px); color: var(--wine); }
.pk-cover-names > * { display: block; line-height: 1.12; }
.pk-cover-names small { font-size: .58em; color: var(--gold); }
.pk-cover-date { font-size: 17px; font-weight: 700; letter-spacing: .14em; }
.pk-cover.is-opening { pointer-events: none; }
.pk-cover.is-opening .pk-cover-content { opacity: 0; transform: scale(1.06); }
.pk-cover.is-opening .pk-door-left { transform: rotateY(-100deg); opacity: 0; }
.pk-cover.is-opening .pk-door-right { transform: rotateY(100deg); opacity: 0; }

/* Inside */
.pk-inside { position: relative; padding: 24px 14px 72px; overflow: hidden; }
.pk-card { animation: pk-rise 2.4s ease 2.8s both; }
@keyframes pk-rise { from { opacity: 0; transform: translateY(36px) scale(.96); } }
.pk-music { position: fixed; right: 12px; bottom: 12px; z-index: 40; padding: 10px 16px; border: 1px solid var(--gold); border-radius: 50px; background: var(--wine-dark); color: var(--gold-light); font: 700 12px "Cormorant Garamond", Georgia, serif; letter-spacing: .14em; cursor: pointer; }
.pk-card, .pk-section { position: relative; z-index: 1; max-width: 520px; margin: 0 auto 20px; background: var(--ivory); box-shadow: 0 20px 45px rgba(0,0,0,.35); }
.pk-card {
  display: flex; flex-direction: column; align-items: center; gap: 18px; padding: 44px 24px 38px;
  border-radius: 260px 260px 22px 22px;
  box-shadow: inset 0 0 0 1px var(--gold), inset 0 0 0 7px var(--ivory), inset 0 0 0 8px var(--gold), 0 20px 45px rgba(0,0,0,.35);
}
.pk-drag { width: 100%; margin-top: 4px; }
.pk-stage { position: relative; width: 100%; height: clamp(160px, 30vh, 230px); }
.pk-person { position: absolute; bottom: 0; width: 38%; height: 100%; padding: 0; border: 0; background: none; }
.pk-person svg { display: block; width: 100%; height: 100%; pointer-events: none; }
.pk-girl { left: 0; z-index: 2; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; transition: transform .6s cubic-bezier(.3,1.3,.5,1); }
.pk-girl.is-dragging { cursor: grabbing; transition: none; }
.pk-girl:not(.is-dragging) svg { animation: pk-nudge 2s ease-in-out infinite; }
.pk-drag.is-met .pk-girl svg { animation: none; }
.pk-boy { right: 0; }
.pk-stage .pk-heart { position: absolute; left: 63%; top: -6px; z-index: 3; pointer-events: none; transition: opacity .2s; }
.pk-heart { color: #c8305a; font-size: 30px; line-height: 1; }
.pk-drag.is-met .pk-heart { animation: pk-beat .6s ease-in-out infinite alternate; }
.pk-track { height: 5px; margin: 8px 8% 10px; border-radius: 5px; background: rgba(198,161,91,.28); overflow: hidden; }
.pk-track span { display: block; height: 100%; background: var(--wine); }
.pk-drag-hint { font-size: 12px; font-weight: 700; letter-spacing: .14em; color: var(--wine); }
.pk-together { display: flex; justify-content: center; align-items: flex-start; width: 100%; height: 190px; }
.pk-together svg { height: 100%; width: 40%; }
.pk-together svg:first-child { margin-right: -22px; }
.pk-together svg:last-child { margin-left: -22px; }
.pk-together .pk-heart { position: relative; z-index: 1; width: 0; display: flex; justify-content: center; }
.pk-arabic { font-family: "Amiri", "Scheherazade New", serif; font-size: 24px; line-height: 1.8; color: var(--wine); }
.pk-small { font-size: 16px; line-height: 1.55; font-weight: 600; }
.pk-quote { max-width: 390px; font-size: 19px; line-height: 1.5; font-style: italic; color: var(--wine); }
.pk-host { font-size: 25px; font-weight: 700; line-height: 1.25; color: var(--wine); }
.pk-degree { margin: 2px 0 8px !important; font-size: 14px; font-weight: 700; letter-spacing: .16em; color: #8a6a26; }
.pk-shukrana { width: 100%; padding-top: 18px; border-top: 1px solid var(--gold); }
.pk-when { font-size: 21px; font-weight: 700; line-height: 1.45; }
.pk-venue { margin-top: 12px !important; font-size: 23px !important; font-weight: 700; color: var(--wine); }
.pk-compliments { position: relative; z-index: 1; margin: 4px 0 18px !important; color: var(--gold-light); font-size: 22px; line-height: 1.5; }
.pk-address { margin-top: 12px !important; font-size: 17px !important; }
.pk-message { font-size: 20px; line-height: 1.5; max-width: 380px; }
.pk-names { font-family: "Great Vibes", cursive; font-weight: 400; font-size: clamp(36px, 10vw, 50px); line-height: 1.15; color: var(--wine); }
.pk-names > * { display: block; }
.pk-names small { font-size: .55em; color: var(--gold); }
.pk-divider { color: var(--gold); letter-spacing: .5em; }
.pk-blessing { font-size: 29px; color: var(--wine); }

.pk-section { padding: 26px 18px; border-radius: 22px; border: 1px solid var(--gold); }
.pk-section h3 { font: 400 40px "Great Vibes", cursive; color: var(--wine); margin-bottom: 14px; }
.pk-section > p { font-size: 19px; }
.pk-countdown { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.pk-count { padding: 14px 4px; border-radius: 14px; background: var(--wine); color: var(--gold-light); }
.pk-count strong { display: block; font-size: 32px; line-height: 1.1; font-variant-numeric: lining-nums tabular-nums; }
.pk-count small { font-size: 10px; letter-spacing: .18em; }
.pk-map { margin-top: 16px; border: 1px solid var(--gold); border-radius: 16px; overflow: hidden; background: #efe5d2; }
.pk-map iframe { display: block; width: 100%; height: 260px; border: 0; }
.pk-actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-top: 16px; }
.pk-actions a { padding: 14px 10px; border: 1px solid var(--wine); border-radius: 50px; color: var(--wine); text-decoration: none; font-size: 13px; font-weight: 700; letter-spacing: .14em; }
.pk-actions a:first-child { background: var(--wine); color: var(--gold-light); }
.pk-close { position: relative; z-index: 1; margin-top: 8px; padding: 12px 24px; border: 1px solid var(--gold); border-radius: 50px; background: transparent; color: var(--gold-light); font: 700 13px "Cormorant Garamond", Georgia, serif; letter-spacing: .18em; cursor: pointer; }
.pk-footer { margin-top: 22px !important; color: var(--gold-light); }

.pk-falling { position: fixed; inset: 0; z-index: 30; pointer-events: none; overflow: hidden; }
.pk-falling svg { position: absolute; top: -40px; opacity: .7; animation: pk-fall linear infinite; }

@keyframes pk-fall { to { transform: translate(40px, 115vh) rotate(220deg); } }
@keyframes pk-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(9px); } }
@keyframes pk-beat { to { scale: 1.25; } }
@media (prefers-reduced-motion: reduce) {
  .pk-door, .pk-cover-content { transition: none; }
  .pk-card { animation: none; }
  .pk-girl svg, .pk-heart { animation: none !important; }
  .pk-falling { display: none; }
}
`;

/* ---------- Background music ---------- */
const MUSIC_URL = weddingMusic; // file: src/wedding_music.mp3
const MUSIC_START = 10; // seconds to skip at the beginning
const MUSIC_VOLUME = 0.35; // 0 = silent, 1 = full volume
const OPENING_TIME = 5400; // milliseconds

/* Everything inside the invitation */
function Inside({ onClose }) {
  return (
    <main className="pk-inside">
      <article className="pk-card">
        <CoupleArt />
        <p className="pk-arabic" lang="ar" dir="rtl">{BISMILLAH}</p>
        <p className="pk-small">In the Name of Allah, the Most Beneficent &amp; Merciful</p>
        <p className="pk-quote">
          “Oh! Allah, guide this Nikah to the best of understanding,
          happiness, prosperity and success.” (Aameen)
        </p>

        <div>
          <p className="pk-host">Mrs. &amp; Mr. Shaik Mohammed Ismail</p>
          <p className="pk-small">
            M.Sc., B.Ed.<br />
            S.A. (Physical Science), Municipal Corporation Urdu High School,
            Salenagaiah Street, Kadapa
          </p>
        </div>

        <p className="pk-message">
          Solicit your gracious presence to bless the couple on the auspicious
          occasion of the marriage of our eldest daughter
        </p>

        <div>
          <h2 className="pk-names">{EVENT.bride}</h2>
          <p className="pk-degree">{EVENT.brideDegree}</p>
          <p className="pk-small">
            Paternal Granddaughter of Late Shaik Chand Peeran, Retd. Teacher<br />
            Maternal Granddaughter of Late Syed Alam, Retd. Teacher
          </p>
        </div>

        <div className="pk-divider">✦ WITH ✦</div>

        <div>
          <h2 className="pk-names">{EVENT.groom}</h2>
          <p className="pk-degree">{EVENT.groomDegree}</p>
          <p className="pk-small">
            Son of <b>Dr. Khaji Syed Mohammed Rafi</b>, B.A.M.S.<br />
            B. Kotha Kota (V &amp; Mdl), Annamayya Dist.
          </p>
        </div>

        <p className="pk-script pk-blessing">Insha Allah</p>

        <div className="pk-shukrana">
          <p className="pk-caps">SHUKRANA</p>
          <p className="pk-when">{SHUKRANA.date}<br />at {SHUKRANA.time}</p>
        </div>
      </article>

      <Countdown />
      {CEREMONIES.map((item) => (
        <Ceremony key={item.name} item={item} />
      ))}

      <section className="pk-section">
        <h3>Contact Us</h3>
        <p className="pk-venue">Mrs. &amp; Mr. Shaik Mohammed Ismail</p>
        <p className="pk-address">
          D.No. 67/149-16, S.B.I. Colony, Mariyapuram, Kadapa
        </p>
        <div className="pk-actions">
          {HOST_PHONES.map((phone) => (
            <a key={phone} href={`tel:+91${phone}`}>CALL {phone}</a>
          ))}
        </div>
      </section>

      <p className="pk-compliments">
        With best compliments from<br />Relatives &amp; Friends
      </p>

      <button type="button" className="pk-close" onClick={onClose}>CLOSE INVITATION ↑</button>
      <p className="pk-caps pk-footer">MADE WITH LOVE ♥</p>
    </main>
  );
}

function App() {
  const [stage, setStage] = useState("closed"); // closed → opening → open
  const [musicStarted, setMusicStarted] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const wantsMusic = useRef(true); // false after the guest turns music off

  const playMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = MUSIC_VOLUME;
    if (audio.currentTime < MUSIC_START) audio.currentTime = MUSIC_START;
    audio.play().catch((error) => console.warn("Music could not play:", error));
  };

  // Pause when the guest leaves the page, and resume when they return
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) audioRef.current?.pause();
      else if (musicStarted && wantsMusic.current) playMusic();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [musicStarted]);

  const toggleMusic = () => {
    wantsMusic.current = !musicOn;
    if (musicOn) audioRef.current?.pause();
    else playMusic();
  };

  const close = () => {
    window.scrollTo(0, 0);
    setStage("closed");
  };

  useEffect(() => {
    if (stage !== "opening") return;
    const timer = setTimeout(() => setStage("open"), OPENING_TIME);
    return () => clearTimeout(timer);
  }, [stage]);

  const open = () => {
    // Browsers allow sound after a tap, so the music starts here
    if (wantsMusic.current) playMusic();
    setMusicStarted(true);
    window.scrollTo(0, 0);
    setStage("opening");
  };

  return (
    <div className="pk-page">
      <style>{STYLES}</style>
      <audio
        ref={audioRef}
        src={MUSIC_URL}
        preload="auto"
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = MUSIC_START;
        }}
        onEnded={(e) => {
          // Repeat from MUSIC_START instead of the very beginning
          e.currentTarget.currentTime = MUSIC_START;
          playMusic();
        }}
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />
      <FallingPetals />
      {stage !== "closed" && <Inside onClose={close} />}
      {stage !== "open" && <Cover opening={stage === "opening"} onOpen={open} />}
      {musicStarted && (
        <button type="button" className="pk-music" onClick={toggleMusic} aria-pressed={musicOn}>
          {musicOn ? "♫ MUSIC ON" : "♪ MUSIC OFF"}
        </button>
      )}
    </div>
  );
}

export default App;
