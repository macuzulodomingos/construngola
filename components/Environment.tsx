const MOTES = [
  { left: "12%", top: "78%", dur: 82, delay: -12 },
  { left: "28%", top: "64%", dur: 96, delay: -40 },
  { left: "47%", top: "88%", dur: 74, delay: -5 },
  { left: "63%", top: "70%", dur: 110, delay: -63 },
  { left: "81%", top: "84%", dur: 88, delay: -27 },
  { left: "92%", top: "58%", dur: 100, delay: -80 },
];

/** The slow background behind every section: soft glows, contour lines and a few drifting motes. */
export default function Environment() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="env-glow" />
      <svg className="env-contours" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="#ede7dc" strokeWidth="1">
          <path d="M-50 620C180 560 300 640 520 590S860 470 1250 540" />
          <path d="M-50 560C200 500 320 580 540 525S880 410 1250 480" />
          <path d="M-50 500C220 440 340 520 560 460S900 350 1250 420" />
          <path d="M-50 440C240 380 360 460 580 395S920 290 1250 360" />
          <path d="M-50 380C260 320 380 400 600 330S940 230 1250 300" />
          <path d="M-50 320C280 260 400 340 620 265S960 170 1250 240" />
          <path d="M-50 260C300 200 420 280 640 200S980 110 1250 180" />
        </g>
      </svg>
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={{ left: m.left, top: m.top, animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s` }}
        />
      ))}
    </div>
  );
}
