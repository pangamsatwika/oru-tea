import { useEffect, useState, useMemo } from 'react';
import mistyHillsBg from '../assets/images/misty-hills-bg.jpg';
import './Hero.css';

// Seeded deterministic leaf canopy generator so every load looks lush and balanced
function buildLeafCanopy(count) {
  const palette = [
    { a: '#6c9d43', b: '#355f23', c: '#162c11', vein: '#9bc46b' },
    { a: '#7fb04d', b: '#43702b', c: '#1d3816', vein: '#b5d882' },
    { a: '#518034', b: '#2a4d1b', c: '#10210c', vein: '#84ad58' },
    { a: '#8fbe58', b: '#4d7d33', c: '#234218', vein: '#c4e491' },
    { a: '#3d6827', b: '#1f3b14', c: '#0d1c0a', vein: '#6d9948' },
  ];

  const leaves = [];
  for (let i = 0; i < count; i += 1) {
    const col = i % 9;
    const row = Math.floor(i / 9);
    const jitterX = ((i * 37) % 15) - 7;
    const jitterY = ((i * 53) % 17) - 8;
    const x = col * 12.2 - 6 + jitterX;
    const y = row * 15.5 - 6 + jitterY;
    const scale = 0.88 + ((i * 29) % 45) / 100;
    const rot = ((i * 67) % 360) - 180;
    const delay = 0.04 + (col * 0.045) + ((i % 4) * 0.035);
    const color = palette[i % palette.length];
    const layer = i % 3;

    leaves.push({
      id: i,
      x,
      y,
      scale,
      rot,
      delay,
      color,
      layer,
    });
  }
  return leaves;
}

const DRIFTING_LEAVES = [
  { id: 1, top: '19%', left: '14%', size: 30, delay: '0s', duration: '14s', rotate: '28deg' },
  { id: 2, top: '34%', left: '46%', size: 22, delay: '3.2s', duration: '16s', rotate: '-18deg' },
  { id: 3, top: '26%', left: '78%', size: 28, delay: '1.5s', duration: '12s', rotate: '46deg' },
  { id: 4, top: '61%', left: '30%', size: 20, delay: '5s', duration: '15s', rotate: '-35deg' },
  { id: 5, top: '48%', left: '89%', size: 24, delay: '2.4s', duration: '13s', rotate: '14deg' },
];

function Hero({ onOrderNow, onExploreMore }) {
  const [revealPhase, setRevealPhase] = useState('covered');
  const canopyLeaves = useMemo(() => buildLeafCanopy(63), []);

  useEffect(() => {
    const sweepTimer = setTimeout(() => {
      setRevealPhase('sweeping');
    }, 520);
    const doneTimer = setTimeout(() => {
      setRevealPhase('revealed');
    }, 2450);

    return () => {
      clearTimeout(sweepTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <section id="home" className="oru-hero">
      {/* Real Misty Tea Plantation Hills Background */}
      <div
        className="hero-bg-image"
        style={{ backgroundImage: `url(${mistyHillsBg})` }}
        aria-hidden="true"
      />

      {/* Drifting Atmospheric Fog Layers */}
      <div className="hero-mist-layer mist-one" aria-hidden="true" />
      <div className="hero-mist-layer mist-two" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      {/* Subtle Ambient Floating Tea Leaves */}
      <div className="hero-floating-leaves" aria-hidden="true">
        {DRIFTING_LEAVES.map((leaf) => (
          <svg
            key={leaf.id}
            className="hero-drift-leaf"
            viewBox="0 0 60 32"
            style={{
              top: leaf.top,
              left: leaf.left,
              width: `${leaf.size}px`,
              animationDelay: leaf.delay,
              animationDuration: leaf.duration,
              '--base-rot': leaf.rotate,
            }}
          >
            <path
              d="M2 18 C14 2, 42 1, 58 14 C44 29, 18 30, 2 18 Z"
              fill="url(#ambientDriftLeaf)"
            />
            <path d="M5 17 Q30 14 54 14" stroke="#9fc17a" strokeWidth="1" fill="none" opacity="0.55" />
            <defs>
              <linearGradient id="ambientDriftLeaf" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#72a14c" />
                <stop offset="55%" stopColor="#3c622b" />
                <stop offset="100%" stopColor="#1c3415" />
              </linearGradient>
            </defs>
          </svg>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="container hero-container">
        <div className="row align-items-end hero-row">
          {/* Left Editorial Typography Stack (matches reference video) */}
          <div className={`col-lg-6 hero-copy ${revealPhase !== 'covered' ? 'is-entered' : ''}`}>
            <span className="hero-eyebrow">CTC BLACK TEA</span>

            <h1 className="hero-title">
              From the hills
              <br />
              <em>to the tea kadai.</em>
            </h1>

            <p className="hero-description">
              Hand-plucked on misty Nilgiri dawn slopes and brewed slow in our neighborhood tea
              kadai — golden, frothy comfort poured straight into your fluted glass.
            </p>

            <div className="hero-cta-group">
              <button type="button" className="btn-cream-pill" onClick={onOrderNow}>
                ORDER NOW
              </button>
              <button type="button" className="btn-outline-cream" onClick={onExploreMore}>
                EXPLORE MORE <i className="fa-solid fa-arrow-down-long ms-1" />
              </button>
            </div>
          </div>

          {/* Right Focal Visual: Photorealistic Fluted Chai Glass + Live Pouring Stream + Biscuits */}
          <div className={`col-lg-6 hero-visual-col ${revealPhase !== 'covered' ? 'is-entered' : ''}`}>
            <div className="hero-chai-stage">
              <div className="hero-chai-aura" aria-hidden="true" />

              {/* Volumetric Rising Steam Wisps */}
              <div className="hero-steam-group" aria-hidden="true">
                <span className="hero-steam s1" />
                <span className="hero-steam s2" />
                <span className="hero-steam s3" />
                <span className="hero-steam s4" />
              </div>

              {/* Hero Hyper-Detailed SVG Chai Glass, Pouring Stream, Swirl & Golden Biscuits */}
              <svg
                className="hero-chai-svg"
                viewBox="0 0 540 560"
                role="img"
                aria-label="Hot golden masala chai continuously pouring into a fluted glass beside two baked butter biscuits"
              >
                <defs>
                  {/* Tea Body Gradient */}
                  <linearGradient id="heroTeaBody" x1="0" y1="0" x2="1" y2="0.15">
                    <stop offset="0%" stopColor="#8a4b16" />
                    <stop offset="18%" stopColor="#c4782b" />
                    <stop offset="44%" stopColor="#e69f4b" />
                    <stop offset="68%" stopColor="#d28432" />
                    <stop offset="88%" stopColor="#9d561b" />
                    <stop offset="100%" stopColor="#6e360d" />
                  </linearGradient>

                  {/* Deep Bottom Gradient */}
                  <linearGradient id="heroTeaDepth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e8a452" stopOpacity="0" />
                    <stop offset="65%" stopColor="#8b4613" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#4f2207" stopOpacity="0.68" />
                  </linearGradient>

                  {/* Creamy Surface Swirl Gradient */}
                  <radialGradient id="heroSurfaceGrad" cx="46%" cy="52%" r="54%">
                    <stop offset="0%" stopColor="#a75a1e" />
                    <stop offset="22%" stopColor="#df9744" />
                    <stop offset="56%" stopColor="#f2bf73" />
                    <stop offset="84%" stopColor="#e7ab5a" />
                    <stop offset="100%" stopColor="#b86b24" />
                  </radialGradient>

                  {/* Pouring Stream Gradient */}
                  <linearGradient id="heroStreamGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7b3c0e" />
                    <stop offset="25%" stopColor="#cf7e2c" />
                    <stop offset="52%" stopColor="#f8cf8b" />
                    <stop offset="76%" stopColor="#c77626" />
                    <stop offset="100%" stopColor="#6e320b" />
                  </linearGradient>

                  {/* Glass Wall Specular Sheen */}
                  <linearGradient id="heroGlassSheen" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
                    <stop offset="9%" stopColor="#fff7ea" stopOpacity="0.1" />
                    <stop offset="30%" stopColor="#ffffff" stopOpacity="0.02" />
                    <stop offset="78%" stopColor="#ffffff" stopOpacity="0.06" />
                    <stop offset="92%" stopColor="#fff4df" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.42" />
                  </linearGradient>

                  {/* Soft Flute Shading */}
                  <linearGradient id="fluteLight" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fff1d2" stopOpacity="0.32" />
                    <stop offset="45%" stopColor="#fff1d2" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#3c1b06" stopOpacity="0.24" />
                  </linearGradient>

                  {/* Biscuit Gradients */}
                  <radialGradient id="biscuitTop" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#f0bd75" />
                    <stop offset="52%" stopColor="#ce8c46" />
                    <stop offset="86%" stopColor="#9c5e24" />
                    <stop offset="100%" stopColor="#734014" />
                  </radialGradient>

                  <linearGradient id="biscuitSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#854c1b" />
                    <stop offset="48%" stopColor="#c98944" />
                    <stop offset="100%" stopColor="#6a3910" />
                  </linearGradient>

                  {/* Clip Inside Glass */}
                  <clipPath id="heroGlassInterior">
                    <path d="M160 226 L340 226 L310 492 Q250 510 190 492 Z" />
                  </clipPath>

                  {/* Shadow Gradient */}
                  <radialGradient id="heroGroundShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.72" />
                    <stop offset="65%" stopColor="#000000" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                  </radialGradient>

                  {/* Soft Edge Blur */}
                  <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" />
                  </filter>
                </defs>

                {/* Ground Shadow */}
                <ellipse cx="268" cy="516" rx="166" ry="26" fill="url(#heroGroundShadow)" />

                {/* Glass Back Rim */}
                <ellipse
                  cx="250"
                  cy="226"
                  rx="92"
                  ry="24"
                  fill="#a66424"
                  fillOpacity="0.32"
                  stroke="rgba(255, 240, 212, 0.48)"
                  strokeWidth="2"
                />

                {/* Glass Interior Tea Volume */}
                <g clipPath="url(#heroGlassInterior)">
                  {/* Warm Amber Tea Base */}
                  <rect x="150" y="218" width="200" height="292" fill="url(#heroTeaBody)" />
                  <rect x="150" y="218" width="200" height="292" fill="url(#heroTeaDepth)" />

                  {/* Realistic Fluted Vertical Facets Inside Liquid */}
                  <path d="M164 226 L192 496 L208 496 L186 226 Z" fill="url(#fluteLight)" />
                  <path d="M192 226 L212 498 L236 498 L224 226 Z" fill="url(#fluteLight)" opacity="0.82" />
                  <path d="M228 226 L239 500 L264 500 L266 226 Z" fill="url(#fluteLight)" opacity="0.65" />
                  <path d="M268 226 L266 499 L292 497 L304 226 Z" fill="url(#fluteLight)" opacity="0.8" />
                  <path d="M306 226 L294 496 L312 494 L334 226 Z" fill="url(#fluteLight)" />

                  {/* Internal Creamy Swirl Clouds */}
                  <g className="hero-inner-swirl" opacity="0.28">
                    <ellipse cx="222" cy="340" rx="28" ry="86" fill="#f7cf92" filter="url(#softGlow)" />
                    <ellipse cx="282" cy="365" rx="24" ry="74" fill="#ffe1ad" filter="url(#softGlow)" />
                  </g>

                  {/* Top Inner Back Glass Rim Shadow */}
                  <path
                    d="M158 224 Q250 250 342 224 L342 248 Q250 274 158 248 Z"
                    fill="#3a1804"
                    opacity="0.18"
                  />
                </g>

                {/* Creamy Frothy Top Surface */}
                <ellipse
                  cx="250"
                  cy="228"
                  rx="88"
                  ry="22"
                  fill="url(#heroSurfaceGrad)"
                />

                {/* Animated Swirl & Ripple Rings on Top of Tea */}
                <g className="hero-tea-surface-fx">
                  <ellipse
                    className="hero-ripple-ring r-a"
                    cx="252"
                    cy="229"
                    rx="24"
                    ry="6"
                    fill="none"
                    stroke="#fff0d2"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    className="hero-ripple-ring r-b"
                    cx="252"
                    cy="229"
                    rx="48"
                    ry="11"
                    fill="none"
                    stroke="#fbe2b4"
                    strokeWidth="1.2"
                  />
                  {/* Vortex Hollow where Stream Strikes */}
                  <ellipse cx="252" cy="229" rx="14" ry="4.5" fill="#7c3a0f" opacity="0.65" />
                  <ellipse cx="252" cy="228" rx="9" ry="3" fill="#e9a24e" opacity="0.85" />
                </g>

                {/* Delicate Frothy Rim Bubbles (just like real kadai chai!) */}
                <g className="hero-foam-bubbles" fill="#fff4e0">
                  <circle cx="176" cy="228" r="2.8" opacity="0.85" />
                  <circle cx="182" cy="224" r="1.9" opacity="0.72" />
                  <circle cx="189" cy="231" r="2.2" opacity="0.78" />
                  <circle cx="196" cy="221" r="2.5" opacity="0.68" />
                  <circle cx="204" cy="236" r="1.8" opacity="0.82" />
                  <circle cx="184" cy="234" r="3.1" opacity="0.62" />
                  <circle cx="212" cy="218" r="1.6" opacity="0.76" />
                  <circle cx="171" cy="226" r="1.5" opacity="0.9" />
                  <circle cx="314" cy="224" r="2.2" opacity="0.66" />
                  <circle cx="322" cy="229" r="1.8" opacity="0.78" />
                  <circle cx="305" cy="218" r="1.7" opacity="0.6" />
                  <circle cx="222" cy="240" r="1.6" opacity="0.7" />
                  <circle cx="198" cy="229" r="1.4" opacity="0.88" />
                </g>

                {/* Continuous Animated Pouring Tea Stream from Above */}
                <g className="hero-svg-stream-group">
                  <path
                    className="hero-stream-core"
                    d="M242 -180 Q248 25 245 229 L259 229 Q256 25 266 -180 Z"
                    fill="url(#heroStreamGrad)"
                  />
                  {/* Flowing Liquid Ribbon Highlights */}
                  <path
                    className="hero-stream-shimmer"
                    d="M251 -180 Q253 25 251 227"
                    stroke="#fff3d8"
                    strokeWidth="2.8"
                    strokeDasharray="24 28"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.85"
                  />
                  <path
                    className="hero-stream-shimmer s-fast"
                    d="M256 -180 Q255 25 255 225"
                    stroke="#ffd89c"
                    strokeWidth="1.8"
                    strokeDasharray="16 22"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.65"
                  />
                  {/* Micro Splash Droplets */}
                  <circle className="hero-splash-dot d-a" cx="238" cy="216" r="2.8" fill="#f7c87d" />
                  <circle className="hero-splash-dot d-b" cx="268" cy="214" r="2.4" fill="#e9a452" />
                  <circle className="hero-splash-dot d-c" cx="248" cy="206" r="2" fill="#fff0cf" />
                </g>

                {/* Outer Thick Transparent Glass Shell & Rim */}
                <path
                  d="M156 226 L344 226 L313 496 Q250 518 187 496 Z"
                  fill="url(#heroGlassSheen)"
                  stroke="rgba(255, 246, 228, 0.56)"
                  strokeWidth="2.2"
                />

                {/* Heavy Clear Glass Base */}
                <path
                  d="M188 476 Q250 494 312 476 L310 502 Q250 522 190 502 Z"
                  fill="rgba(244, 237, 225, 0.24)"
                  stroke="rgba(255, 244, 222, 0.44)"
                  strokeWidth="1.4"
                />
                <path
                  d="M198 488 Q250 504 302 488"
                  fill="none"
                  stroke="rgba(255, 250, 238, 0.58)"
                  strokeWidth="2"
                />

                {/* Front Glass Lip Highlight */}
                <path
                  d="M156 226 Q250 254 344 226"
                  fill="none"
                  stroke="rgba(255, 248, 235, 0.85)"
                  strokeWidth="2.6"
                />
                {/* Crisp Left Vertical Reflection Highlight */}
                <path
                  d="M168 238 L194 484"
                  stroke="rgba(255, 255, 255, 0.48)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                <path
                  d="M328 240 L304 482"
                  stroke="rgba(255, 244, 218, 0.34)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Two Golden Baked Butter Digestive Biscuits (Right Base, like reference video!) */}
                <g className="hero-biscuits-pair">
                  {/* Back Leaning Biscuit */}
                  <g transform="translate(310, 444) rotate(22)">
                    <ellipse cx="44" cy="40" rx="46" ry="38" fill="url(#biscuitSide)" stroke="#683811" strokeWidth="1.5" />
                    <ellipse cx="38" cy="34" rx="44" ry="36" fill="url(#biscuitTop)" />
                    <ellipse cx="38" cy="34" rx="34" ry="27" fill="none" stroke="#a6692c" strokeWidth="1.2" strokeDasharray="3 5" opacity="0.65" />
                    {/* Docking Holes */}
                    <g fill="#734014">
                      <circle cx="24" cy="24" r="2.2" />
                      <circle cx="38" cy="20" r="2.2" />
                      <circle cx="52" cy="25" r="2.2" />
                      <circle cx="20" cy="38" r="2.2" />
                      <circle cx="38" cy="35" r="2.4" />
                      <circle cx="56" cy="38" r="2.2" />
                      <circle cx="28" cy="48" r="2.2" />
                      <circle cx="46" cy="48" r="2.2" />
                    </g>
                  </g>

                  {/* Front Leaning/Resting Biscuit */}
                  <g transform="translate(364, 412) rotate(-26)">
                    <ellipse cx="14" cy="44" rx="46" ry="36" fill="url(#biscuitSide)" stroke="#5c2f0c" strokeWidth="1.6" />
                    <ellipse cx="6" cy="40" rx="44" ry="35" fill="url(#biscuitTop)" />
                    <ellipse cx="6" cy="40" rx="34" ry="26" fill="none" stroke="#9e6226" strokeWidth="1.2" strokeDasharray="3 5" opacity="0.68" />
                    {/* Docking Holes */}
                    <g fill="#6d3a10">
                      <circle cx="-8" cy="28" r="2.2" />
                      <circle cx="8" cy="25" r="2.2" />
                      <circle cx="22" cy="30" r="2.2" />
                      <circle cx="-11" cy="42" r="2.2" />
                      <circle cx="6" cy="40" r="2.5" />
                      <circle cx="23" cy="43" r="2.2" />
                      <circle cx="-4" cy="54" r="2.2" />
                      <circle cx="14" cy="54" r="2.2" />
                    </g>
                    {/* Baked Rim Highlight */}
                    <path
                      d="M-30 24 Q6 2 40 24"
                      fill="none"
                      stroke="#ffe3b2"
                      strokeWidth="1.6"
                      opacity="0.45"
                    />
                  </g>

                  {/* Tiny Golden Crumbs */}
                  <circle cx="316" cy="512" r="2.2" fill="#c88842" />
                  <circle cx="328" cy="518" r="1.5" fill="#e1a962" />
                  <circle cx="412" cy="514" r="2" fill="#b77432" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Hint */}
      <a href="#pouring" className="hero-scroll-hint" aria-label="Scroll to tea pouring animation">
        <span className="scroll-line" />
        <span className="scroll-text">Scroll</span>
      </a>

      {/* ============================================================
          SIGNATURE LUSH TEA-LEAF CANOPY CURTAIN REVEAL
          Matches reference video 00:00 – 00:02.6 dynamically
          ============================================================ */}
      <div className={`hero-leaf-curtain phase-${revealPhase}`} aria-hidden="true">
        <div className="curtain-deep-base" />
        <div className="curtain-canopy-grid">
          {canopyLeaves.map((leaf) => (
            <svg
              key={leaf.id}
              className={`canopy-leaf layer-${leaf.layer}`}
              viewBox="0 0 180 96"
              style={{
                left: `${leaf.x}%`,
                top: `${leaf.y}%`,
                transform: `scale(${leaf.scale}) rotate(${leaf.rot}deg)`,
                transitionDelay: `${leaf.delay}s`,
                '--leaf-rot': `${leaf.rot}deg`,
                '--leaf-scale': leaf.scale,
              }}
            >
              <defs>
                <linearGradient id={`lf-${leaf.id}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={leaf.color.a} />
                  <stop offset="52%" stopColor={leaf.color.b} />
                  <stop offset="100%" stopColor={leaf.color.c} />
                </linearGradient>
              </defs>
              <path
                d="M4 50 C36 6, 118 2, 174 44 C132 90, 48 92, 4 50 Z"
                fill={`url(#lf-${leaf.id})`}
              />
              {/* Central Midrib */}
              <path
                d="M10 49 Q92 42 166 44"
                stroke={leaf.color.vein}
                strokeWidth="2.1"
                fill="none"
                opacity="0.62"
              />
              {/* Delicate Side Veins */}
              <path
                d="M46 46 L68 22 M78 44 L104 20 M112 43 L134 25 M58 47 L82 72 M92 45 L118 70 M124 44 L144 62"
                stroke={leaf.color.vein}
                strokeWidth="1.05"
                fill="none"
                opacity="0.38"
              />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
