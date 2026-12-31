import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer id="contact" className="oru-footer">
      <div className="container">
        <div className="row g-5 pb-5">
          {/* Brand Column */}
          <div className="col-lg-4">
            <a href="#home" className="footer-brand">
              Or<span className="oru-u-accent">u</span> Tea
              <i className="fa-solid fa-leaf ms-2" aria-hidden="true" />
            </a>
            <p className="footer-about">
              From misty Nilgiri ridge estates to the clink of fluted glasses at our neighborhood
              tea kadai. Hand-plucked leaves, honest spices, poured fresh all day.
            </p>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X / Twitter">
                <i className="fa-brands fa-x-twitter" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <i className="fa-brands fa-youtube" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-4 col-lg-2">
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#pouring">The Pour</a></li>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#menu">Daily Menu</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div className="col-6 col-md-4 col-lg-3">
            <h4 className="footer-heading">Kadai Hours</h4>
            <ul className="footer-info-list">
              <li>
                <span>Morning Brew</span>
                <strong>6:30 AM – 11:30 AM</strong>
              </li>
              <li>
                <span>Afternoon Chai</span>
                <strong>12:00 PM – 4:00 PM</strong>
              </li>
              <li>
                <span>Evening Rush</span>
                <strong>4:00 PM – 10:00 PM</strong>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 col-lg-3">
            <h4 className="footer-heading">Visit &amp; Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <i className="fa-solid fa-location-dot" />
                <span>42 Cloud Mist Lane, Coonoor Road, Nilgiris, TN</span>
              </li>
              <li>
                <i className="fa-solid fa-phone" />
                <a href="tel:+919840012345">+91 98400 12345</a>
              </li>
              <li>
                <i className="fa-regular fa-envelope" />
                <a href="mailto:hello@orutea.in">hello@orutea.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="mb-0">© {CURRENT_YEAR} Orū Tea Kadai. Crafted with steam &amp; care.</p>
          <p className="mb-0">From the hills to your glass.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
