import { useState, useEffect } from 'react';
import './TeaAnimation.css';

const BREW_PROFILES = [
  {
    id: 'ctc-chai',
    name: 'Kadai CTC Masala Chai',
    subtitle: 'Signature Hill Brew',
    temp: '92°C',
    steep: '4 min',
    liquidTop: '#e79e4a',
    liquidMid: '#c47228',
    liquidDeep: '#7d3e11',
    foam: '#f7dfc0',
    glow: 'rgba(218, 138, 56, 0.34)',
    notes: 'Malted Assam & Nilgiri body with warm crushed ginger, clove, and velvety milk froth.',
    productId: 1,
  },
  {
    id: 'ginger-chai',
    name: 'Fresh Inji (Ginger) Chai',
    subtitle: 'Monsoon Classic',
    temp: '94°C',
    steep: '4.5 min',
    liquidTop: '#ebb064',
    liquidMid: '#c97e2f',
    liquidDeep: '#844616',
    foam: '#faebd4',
    glow: 'rgba(232, 162, 74, 0.34)',
    notes: 'Crisp zesty mountain ginger layered into brisk amber tea for an invigorating pour.',
    productId: 2,
  },
  {
    id: 'sulaimani',
    name: 'Malabar Sulaimani',
    subtitle: 'Spiced Black Tea',
    temp: '89°C',
    steep: '3 min',
    liquidTop: '#c45b28',
    liquidMid: '#8a2d11',
    liquidDeep: '#4a1508',
    foam: '#e9985a',
    glow: 'rgba(186, 68, 32, 0.35)',
    notes: 'Crystal ruby-amber spiced black tea finished with bright lime zest and fresh mint.',
    productId: 3,
  },
  {
    id: 'green-tea',
    name: 'Nilgiri Misty Green',
    subtitle: 'First Flush Leaf',
    temp: '80°C',
    steep: '2.5 min',
    liquidTop: '#c9d17b',
    liquidMid: '#92a64c',
    liquidDeep: '#566828',
    foam: '#ecf0c8',
    glow: 'rgba(146, 178, 78, 0.28)',
    notes: 'Delicate jade-gold highland infusion with fresh dew aroma and soft honeyed finish.',
    productId: 4,
  },
];

const POUR_STAGES = [
  { id: 'tilt', label: 'Heating & Lifting Kettle', range: [0, 14] },
  { id: 'pour', label: 'Continuous Golden Pour', range: [14, 68] },
  { id: 'froth', label: 'Settling Foam & Rising Steam', range: [68, 90] },
  { id: 'serve', label: 'Ready to Serve Hot', range: [90, 100] },
];

function TeaAnimation({ onOrderBrew }) {
  const [selectedBrewId, setSelectedBrewId] = useState(BREW_PROFILES[0].id);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 100 loop

  const activeBrew = BREW_PROFILES.find((b) => b.id === selectedBrewId) || BREW_PROFILES[0];

  // Smooth continuous pouring cycle
  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.65));
    }, 55);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Derived visual states from loop progress
  const isKettleTilted = progress >= 8 && progress <= 72;
  const isStreamActive = progress >= 14 && progress <= 68;

  // Tea level rises from 0% to 84% smoothly while pouring, holds, then gently resets
  let fillPercent = 0;
  if (progress < 14) {
    fillPercent = 6;
  } else if (progress <= 68) {
    fillPercent = 6 + ((progress - 14) / 54) * 78;
  } else if (progress <= 93) {
    fillPercent = 84;
  } else {
    fillPercent = Math.max(6, 84 - ((progress - 93) / 7) * 78);
  }

  // Compute SVG liquid top Y inside glass interior (bottom=382, top=186, height=196)
  const glassBottom = 384;
  const glassUsableHeight = 192;
  const liquidHeight = (fillPercent / 100) * glassUsableHeight;
  const liquidTopY = glassBottom - liquidHeight;

  const activeStage =
    POUR_STAGES.find((s) => progress >= s.range[0] && progress < s.range[1]) || POUR_STAGES[3];

  const handleRestartPour = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <section id="pouring" className="oru-section tea-pour-section">
      <div className="pour-bg-glow" style={{ background: activeBrew.glow }} aria-hidden="true" />

      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Side: Realistic Continuous SVG/CSS Tea Pouring Animation */}
          <div className="col-lg-6">
            <div className="pour-stage-card">
              <div className="pour-stage-badge">
                <span className={`live-dot ${isPlaying ? 'active' : ''}`} />
                {activeStage.label}
              </div>

              <div className="pour-animation-viewport">
                {/* Volumetric Rising Steam Wisps */}
                <div
                  className="pour-steam-layer"
                  style={{ opacity: fillPercent > 28 ? 1 : 0.25 }}
                  aria-hidden="true"
                >
                  <span className="p-steam ps1" />
                  <span className="p-steam ps2" />
                  <span className="p-steam ps3" />
                  <span className="p-steam ps4" />
                </div>

                {/* Main SVG Tea Pouring Scene */}
                <svg
                  className="pour-svg-scene"
                  viewBox="0 0 420 440"
                  role="img"
                  aria-label={`Animated pouring of ${activeBrew.name} into a transparent fluted glass`}
                >
                  <defs>
                    {/* Brass Kettle Gradient */}
                    <linearGradient id="brassBody" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f0ca86" />
                      <stop offset="32%" stopColor="#c58b3c" />
                      <stop offset="72%" stopColor="#7b4c18" />
                      <stop offset="100%" stopColor="#462809" />
                    </linearGradient>

                    <linearGradient id="brassShine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fff0cc" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#c58b3c" stopOpacity="0" />
                    </linearGradient>

                    {/* Dynamic Tea Liquid Gradient */}
                    <linearGradient id="teaLiquidGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={activeBrew.liquidTop} />
                      <stop offset="52%" stopColor={activeBrew.liquidMid} />
                      <stop offset="100%" stopColor={activeBrew.liquidDeep} />
                    </linearGradient>

                    {/* Flowing Tea Stream Gradient */}
                    <linearGradient id="streamGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={activeBrew.liquidDeep} />
                      <stop offset="35%" stopColor={activeBrew.liquidTop} />
                      <stop offset="55%" stopColor="#fff1d6" stopOpacity="0.92" />
                      <stop offset="80%" stopColor={activeBrew.liquidMid} />
                      <stop offset="100%" stopColor={activeBrew.liquidDeep} />
                    </linearGradient>

                    {/* Glass Reflection Gradient */}
                    <linearGradient id="glassWallGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                      <stop offset="14%" stopColor="#ffffff" stopOpacity="0.06" />
                      <stop offset="48%" stopColor="#dce7e0" stopOpacity="0.03" />
                      <stop offset="84%" stopColor="#ffffff" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
                    </linearGradient>

                    {/* Clip Path for Fluted Glass Interior */}
                    <clipPath id="flutedGlassClip">
                      <path d="M138 178 L282 178 L260 384 Q210 398 160 384 Z" />
                    </clipPath>

                    {/* Soft Surface Glow */}
                    <radialGradient id="foamGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fff4e0" stopOpacity="0.9" />
                      <stop offset="100%" stopColor={activeBrew.foam} stopOpacity="0.2" />
                    </radialGradient>

                    <radialGradient id="tableShadow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#000000" stopOpacity="0.68" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft Ground Shadow under Glass & Biscuits */}
                  <ellipse cx="212" cy="404" rx="112" ry="18" fill="url(#tableShadow)" />
                  <ellipse cx="305" cy="402" rx="46" ry="10" fill="url(#tableShadow)" />

                  {/* Animated Traditional Brass Tea Kettle */}
                  <g
                    className={`kettle-group ${isKettleTilted ? 'is-tilted' : ''}`}
                    style={{ transformOrigin: '258px 94px' }}
                  >
                    {/* Spout */}
                    <path
                      d="M272 78 C246 86, 224 96, 206 112 L212 119 C232 108, 254 102, 276 99 Z"
                      fill="url(#brassBody)"
                    />
                    {/* Spout Rim */}
                    <ellipse cx="209" cy="115.5" rx="4" ry="5.5" transform="rotate(-32 209 115.5)" fill="#3b2209" />
                    {/* Handle */}
                    <path
                      d="M342 62 C378 60, 382 116, 338 118"
                      fill="none"
                      stroke="url(#brassBody)"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                    {/* Kettle Body */}
                    <path
                      d="M272 58 Q312 48 352 58 L360 116 Q312 132 264 116 Z"
                      fill="url(#brassBody)"
                    />
                    {/* Body Highlight */}
                    <path
                      d="M282 62 Q302 58 318 62 L322 112 Q302 118 282 112 Z"
                      fill="url(#brassShine)"
                      opacity="0.45"
                    />
                    {/* Lid */}
                    <ellipse cx="312" cy="57" rx="40" ry="9" fill="#9a6423" />
                    <ellipse cx="312" cy="55" rx="34" ry="6" fill="#d9a152" />
                    {/* Knob */}
                    <circle cx="312" cy="44" r="7" fill="url(#brassBody)" />
                    <circle cx="310" cy="42" r="2.2" fill="#fff0cc" opacity="0.8" />
                  </g>

                  {/* Continuous Flowing Tea Stream from Spout into Rising Liquid */}
                  {isStreamActive && (
                    <g className="svg-pour-stream">
                      <path
                        d={`M223 148 Q214 ${(148 + liquidTopY) / 2 - 4} 210 ${liquidTopY + 10}`}
                        stroke="url(#streamGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        className="stream-shimmer-line"
                        d={`M222 149 Q213 ${(149 + liquidTopY) / 2 - 4} 209 ${liquidTopY + 8}`}
                        stroke="#fff3da"
                        strokeWidth="2.5"
                        strokeDasharray="16 22"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </g>
                  )}

                  {/* Glass Back Rim */}
                  <ellipse
                    cx="210"
                    cy="178"
                    rx="72"
                    ry="14"
                    fill="rgba(255,255,255,0.04)"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.5"
                  />

                  {/* Clipped Rising Tea Liquid & Wave Surface */}
                  <g clipPath="url(#flutedGlassClip)">
                    {/* Rising Liquid Body */}
                    <rect
                      x="130"
                      y={liquidTopY}
                      width="162"
                      height={glassBottom - liquidTopY + 24}
                      fill="url(#teaLiquidGrad)"
                    />

                    {/* Subtle Inner Liquid Turbulence Streaks */}
                    <g opacity={isStreamActive ? 0.42 : 0.16}>
                      <ellipse
                        cx="210"
                        cy={liquidTopY + 34}
                        rx="38"
                        ry="24"
                        fill={activeBrew.liquidTop}
                        opacity="0.32"
                      />
                      <path
                        className="liquid-wave-path"
                        d={`M125 ${liquidTopY + 4} Q168 ${liquidTopY - 8} 210 ${liquidTopY + 3} T295 ${liquidTopY + 4} L295 ${liquidTopY + 22} L125 ${liquidTopY + 22} Z`}
                        fill={activeBrew.foam}
                        opacity="0.72"
                      />
                    </g>

                    {/* Frothy Top Surface Ellipse */}
                    <ellipse
                      cx="210"
                      cy={liquidTopY + 3}
                      rx="68"
                      ry="11"
                      fill={activeBrew.foam}
                      opacity="0.92"
                    />
                    <ellipse
                      cx="210"
                      cy={liquidTopY + 3}
                      rx={isStreamActive ? 22 : 12}
                      ry={isStreamActive ? 6 : 3}
                      fill="url(#foamGlow)"
                    />

                    {/* Animated Foam Micro-Bubbles */}
                    {fillPercent > 15 && (
                      <g className="foam-bubbles">
                        <circle cx="174" cy={liquidTopY + 3} r="2.6" fill="#fff7ea" opacity="0.8" />
                        <circle cx="182" cy={liquidTopY + 5} r="1.8" fill="#fff7ea" opacity="0.7" />
                        <circle cx="240" cy={liquidTopY + 2} r="2.9" fill="#fff7ea" opacity="0.78" />
                        <circle cx="250" cy={liquidTopY + 6} r="2" fill="#fff7ea" opacity="0.65" />
                        <circle cx="195" cy={liquidTopY + 1} r="1.6" fill="#fff7ea" opacity="0.85" />
                        <circle cx="226" cy={liquidTopY + 6} r="2.1" fill="#fff7ea" opacity="0.72" />
                      </g>
                    )}

                    {/* Impact Splash Droplets */}
                    {isStreamActive && (
                      <g className="svg-splash-drops">
                        <circle cx="194" cy={liquidTopY - 12} r="3" fill={activeBrew.liquidTop} />
                        <circle cx="228" cy={liquidTopY - 15} r="2.8" fill={activeBrew.liquidTop} />
                        <circle cx="204" cy={liquidTopY - 22} r="2.1" fill={activeBrew.foam} />
                      </g>
                    )}

                    {/* Fluted Glass Vertical Rib Reflections */}
                    <path d="M164 178 L178 384" stroke="rgba(255,255,255,0.22)" strokeWidth="4" />
                    <path d="M192 178 L199 384" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
                    <path d="M228 178 L221 384" stroke="rgba(255,255,255,0.16)" strokeWidth="5" />
                    <path d="M256 178 L242 384" stroke="rgba(255,255,255,0.24)" strokeWidth="3.5" />
                  </g>

                  {/* Thick Fluted Glass Outer Shell */}
                  <path
                    d="M138 178 L282 178 L260 384 Q210 398 160 384 Z"
                    fill="url(#glassWallGrad)"
                    stroke="rgba(244,237,225,0.42)"
                    strokeWidth="2"
                  />

                  {/* Heavy Glass Base */}
                  <path
                    d="M159 376 Q210 388 261 376 L258 394 Q210 408 162 394 Z"
                    fill="rgba(244,237,225,0.18)"
                    stroke="rgba(244,237,225,0.34)"
                    strokeWidth="1.2"
                  />

                  {/* Front Glass Rim Highlight */}
                  <path
                    d="M138 178 Q210 194 282 178"
                    fill="none"
                    stroke="rgba(255,255,255,0.62)"
                    strokeWidth="2.2"
                  />

                  {/* Classic Side Biscuits Pair */}
                  <g className="pour-biscuits" transform="translate(274, 344)">
                    <ellipse cx="26" cy="40" rx="28" ry="22" transform="rotate(-18 26 40)" fill="#b97736" stroke="#7d4a1b" strokeWidth="1.5" />
                    <ellipse cx="23" cy="36" rx="26" ry="20" transform="rotate(-18 23 36)" fill="#d69650" />
                    <circle cx="15" cy="32" r="1.8" fill="#7d4a1b" />
                    <circle cx="25" cy="28" r="1.8" fill="#7d4a1b" />
                    <circle cx="32" cy="37" r="1.8" fill="#7d4a1b" />
                    <circle cx="21" cy="42" r="1.8" fill="#7d4a1b" />

                    <ellipse cx="48" cy="52" rx="27" ry="12" fill="#9e6227" stroke="#6f3f14" strokeWidth="1.3" />
                    <ellipse cx="48" cy="49" rx="26" ry="10.5" fill="#d99d56" />
                    <circle cx="38" cy="49" r="1.5" fill="#6f3f14" />
                    <circle cx="48" cy="47" r="1.5" fill="#6f3f14" />
                    <circle cx="58" cy="50" r="1.5" fill="#6f3f14" />
                  </g>
                </svg>
              </div>

              {/* Fill Level Bar + Controls */}
              <div className="pour-controls-bar">
                <div className="pour-meter">
                  <div className="pour-meter-labels">
                    <span>Glass Level</span>
                    <span>{Math.round(fillPercent)}%</span>
                  </div>
                  <div className="pour-meter-track">
                    <div
                      className="pour-meter-fill"
                      style={{
                        width: `${fillPercent}%`,
                        background: `linear-gradient(90deg, ${activeBrew.liquidDeep}, ${activeBrew.liquidTop})`,
                      }}
                    />
                  </div>
                </div>

                <div className="pour-ctrl-btns">
                  <button
                    type="button"
                    className="pour-ctrl-btn"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    title={isPlaying ? 'Pause pour' : 'Resume pour'}
                    aria-label={isPlaying ? 'Pause pouring animation' : 'Resume pouring animation'}
                  >
                    <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`} />
                  </button>
                  <button
                    type="button"
                    className="pour-ctrl-btn"
                    onClick={handleRestartPour}
                    title="Replay from empty glass"
                    aria-label="Replay pouring animation"
                  >
                    <i className="fa-solid fa-rotate-right" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Brew Selector & Details */}
          <div className="col-lg-6">
            <span className="eyebrow-label">The Ritual of the Pour</span>
            <h2 className="section-heading">
              Watch every drop <em>find its warmth.</em>
            </h2>
            <p className="section-subtitle mb-4">
              At a true roadside tea kadai, the pour isn’t just service — it’s how aroma awakens,
              froth rises, and two humble ingredients turn into an unforgettable evening ritual.
            </p>

            {/* Brew Tabs */}
            <div className="brew-selector-grid mb-4">
              {BREW_PROFILES.map((brew) => (
                <button
                  key={brew.id}
                  type="button"
                  className={`brew-pill-card ${brew.id === selectedBrewId ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedBrewId(brew.id);
                    setProgress(10);
                    setIsPlaying(true);
                  }}
                >
                  <span
                    className="brew-swatch"
                    style={{
                      background: `linear-gradient(135deg, ${brew.liquidTop}, ${brew.liquidDeep})`,
                    }}
                  />
                  <span className="brew-pill-info">
                    <strong>{brew.name}</strong>
                    <small>{brew.subtitle}</small>
                  </span>
                </button>
              ))}
            </div>

            {/* Active Brew Specs */}
            <div className="brew-notes-box mb-4">
              <p className="brew-notes-text">“{activeBrew.notes}”</p>
              <div className="brew-specs-row">
                <div className="brew-spec">
                  <i className="fa-solid fa-temperature-high" />
                  <div>
                    <span>Serving Temp</span>
                    <strong>{activeBrew.temp}</strong>
                  </div>
                </div>
                <div className="brew-spec">
                  <i className="fa-regular fa-clock" />
                  <div>
                    <span>Steep Time</span>
                    <strong>{activeBrew.steep}</strong>
                  </div>
                </div>
                <div className="brew-spec">
                  <i className="fa-solid fa-mug-hot" />
                  <div>
                    <span>Vessel</span>
                    <strong>Fluted Glass</strong>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn-cream-pill"
              onClick={() => onOrderBrew(activeBrew.productId)}
            >
              <i className="fa-solid fa-bag-shopping" /> Add {activeBrew.name} to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TeaAnimation;
