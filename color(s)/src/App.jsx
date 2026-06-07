import { useState, useRef } from "react";

const DEFAULT_COLORS = [
  "#d34a4a", "#e27933", "#ffae00", "#ffe600",
  "#f7f5f5", "#8e97af", "#65657e", "#3f3f58",
];

function randomColor() {
  const h = Math.floor(Math.random() * 360);
  const s = Math.floor(55 + Math.random() * 30);
  const l = Math.floor(40 + Math.random() * 25);
  return `hsl(${h},${s}%,${l}%)`;
}

const Butterfly = ({ color, duration, delay, scale, zIndex }) => (
  <div
    className="butterfly-wrapper"
    style={{ animationDuration: duration, animationDelay: delay, zIndex }}
  >
    <div className="butterfly-flap" style={{ transform: `scale(${scale})` }}>
      <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`lg${delay}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="40%" stopColor={color} stopOpacity="0.8" />
            <stop offset="100%" stopColor={color} stopOpacity="0.2" />
          </radialGradient>
          <filter id={`glow${delay}`}>
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* left wings */}
        <ellipse className="wing-left-top" cx="18" cy="13" rx="16" ry="11" fill={`url(#lg${delay})`} filter={`url(#glow${delay})`} opacity="0.85" />
        <ellipse className="wing-left-bot" cx="14" cy="27" rx="11" ry="8" fill={`url(#lg${delay})`} filter={`url(#glow${delay})`} opacity="0.7" />
        {/* right wings */}
        <ellipse className="wing-right-top" cx="42" cy="13" rx="16" ry="11" fill={`url(#lg${delay})`} filter={`url(#glow${delay})`} opacity="0.85" />
        <ellipse className="wing-right-bot" cx="46" cy="27" rx="11" ry="8" fill={`url(#lg${delay})`} filter={`url(#glow${delay})`} opacity="0.7" />
        {/* body */}
        <ellipse cx="30" cy="20" rx="2.5" ry="10" fill="rgba(255,255,255,0.9)" />
        {/* antennae */}
        <line x1="30" y1="10" x2="22" y2="3" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round" />
        <line x1="30" y1="10" x2="38" y2="3" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round" />
        <circle cx="22" cy="3" r="1.5" fill="rgba(255,255,255,0.8)" />
        <circle cx="38" cy="3" r="1.5" fill="rgba(255,255,255,0.8)" />
      </svg>
    </div>
  </div>
);

const App = () => {
  const [colors, setColors] = useState(DEFAULT_COLORS);
  const [activeIdx, setActiveIdx] = useState(null);
  const [bgColor, setBgColor] = useState("#000000");
  const [activeColor, setActiveColor] = useState("#e27933");
  const bgTimer = useRef(null);

  const handleClick = (i) => {
    setActiveIdx(i);
    setActiveColor(colors[i]);
    clearTimeout(bgTimer.current);
    bgTimer.current = setTimeout(() => setBgColor(colors[i]), 80);
  };

  const handleRandomize = () => {
    setColors(Array.from({ length: 8 }, randomColor));
    setActiveIdx(null);
    setBgColor("#000000");
    setActiveColor("#e27933");
  };

  return (
    <div className="main" style={{ background: bgColor }}>
      <Butterfly color={activeColor} duration="7s" delay="0s" scale={1} zIndex={5} />
      <Butterfly color={activeColor} duration="9s" delay="-3s" scale={0.75} zIndex={3} />
      <Butterfly color={activeColor} duration="11s" delay="-6s" scale={0.6} zIndex={12} />
      <div className="color_container">
        <div className={`color color1${activeIdx === 0 ? " color--active" : ""}`} style={{ background: colors[0] }} onClick={() => handleClick(0)}><span className="border-ring"></span></div>
        <div className={`color color2${activeIdx === 1 ? " color--active" : ""}`} style={{ background: colors[1] }} onClick={() => handleClick(1)}><span className="border-ring"></span></div>
        <div className={`color color3${activeIdx === 2 ? " color--active" : ""}`} style={{ background: colors[2] }} onClick={() => handleClick(2)}><span className="border-ring"></span></div>
        <div className={`color color4${activeIdx === 3 ? " color--active" : ""}`} style={{ background: colors[3] }} onClick={() => handleClick(3)}><span className="border-ring"></span></div>
        <div className={`color color5${activeIdx === 4 ? " color--active" : ""}`} style={{ background: colors[4] }} onClick={() => handleClick(4)}><span className="border-ring"></span></div>
        <div className={`color color6${activeIdx === 5 ? " color--active" : ""}`} style={{ background: colors[5] }} onClick={() => handleClick(5)}><span className="border-ring"></span></div>
        <div className={`color color7${activeIdx === 6 ? " color--active" : ""}`} style={{ background: colors[6] }} onClick={() => handleClick(6)}><span className="border-ring"></span></div>
        <div className={`color color8${activeIdx === 7 ? " color--active" : ""}`} style={{ background: colors[7] }} onClick={() => handleClick(7)}><span className="border-ring"></span></div>
      </div>
      <button className="randomize-btn" onClick={handleRandomize}>✦ Randomize colors</button>
    </div>
  );
};

export default App;