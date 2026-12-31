import { useState } from 'react';
import aboutEstateImg from '../assets/images/about-estate.jpg';
import './About.css';

const PILLARS = [
  {
    icon: 'fa-solid fa-mountain-sun',
    title: '6,200 ft Single-Estate',
    text: 'Sourced directly from misty family-run slopes in the Nilgiris and Munnar.',
  },
  {
    icon: 'fa-solid fa-leaf',
    title: 'Two Leaves & a Bud',
    text: 'Hand-plucked before sunrise when essential oils and aroma peak naturally.',
  },
  {
    icon: 'fa-solid fa-mortar-pestle',
    title: 'Freshly Crushed Spices',
    text: 'Whole Idukki cardamom, young ginger, and clove pounded fresh every morning.',
  },
];

function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="oru-section about-section">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Photography Frame */}
          <div className="col-lg-6">
            <div className="about-image-frame">
              <img
                src={aboutEstateImg}
                alt="Tea farmer's hands gently plucking two fresh leaves and a bud in a misty mountain estate"
                className="about-estate-img"
              />
              <div className="about-image-overlay" />
              <div className="about-floating-stat">
                <span className="stat-num">1984</span>
                <span className="stat-label">Estate Roots</span>
              </div>
              <div className="about-origin-tag">
                <i className="fa-solid fa-location-dot" />
                <span>Coonoor &amp; Munnar Slopes</span>
              </div>
            </div>
          </div>

          {/* Right Brand Story */}
          <div className="col-lg-6">
            <span className="eyebrow-label">Our Story</span>
            <h2 className="section-heading">
              Born in the clouds, <em>shared on every corner.</em>
            </h2>

            <p className="section-subtitle">
              Long before a glass reaches your hands, it begins at dawn in cool mountain fog. Orū
              Tea partners directly with small-holder gardens to bring brisk, full-bodied CTC
              leaves straight from rolling hill terraces to the warmth of a neighborhood tea kadai.
            </p>

            {expanded && (
              <div className="about-expanded-story">
                <p>
                  Every batch is withered under mountain air, slow-rolled, and sealed within 48
                  hours of plucking so none of its malty brightness escapes. Back at our kadai, we
                  simmer thick farm milk alongside freshly pounded ginger, green cardamom, and
                  whole spices — then pull each cup high between brass tumblers for that signature
                  silky froth.
                </p>
                <p className="mb-0">
                  No artificial syrups, no shortcuts — just honest leaves, boiling water, patient
                  craft, and conversations that linger longer than the steam.
                </p>
              </div>
            )}

            <div className="about-pillars">
              {PILLARS.map((item) => (
                <div key={item.title} className="about-pillar-item">
                  <div className="pillar-icon">
                    <i className={item.icon} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-1">
              <button
                type="button"
                className="btn-outline-cream"
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? 'Show Less' : 'Read More'}
                <i className={`fa-solid ${expanded ? 'fa-chevron-up' : 'fa-chevron-right'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
