import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar({
  cartCount,
  onCartClick,
  onLoginClick,
  onRegisterClick,
  currentUser,
  onLogout,
  onReplayIntro,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`oru-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container oru-nav-inner">
        {/* Brand Logo */}
        <a href="#home" className="oru-brand" onClick={closeMenu}>
          <span className="oru-brand-wordmark">
            Or<span className="oru-u-accent">u</span> Tea
          </span>
          <i className="fa-solid fa-leaf oru-brand-leaf" aria-hidden="true" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="oru-nav-links d-none d-lg-flex" aria-label="Primary navigation">
          <a href="#home" className="oru-nav-link">Home</a>
          <a href="#about" className="oru-nav-link">About</a>
          <a href="#products" className="oru-nav-link">Products</a>
          <a href="#menu" className="oru-nav-link">Menu</a>
          <a href="#contact" className="oru-nav-link">Contact</a>
        </nav>

        {/* Right Actions */}
        <div className="oru-nav-actions">
          <button
            type="button"
            className="oru-icon-btn d-none d-sm-inline-flex"
            onClick={onReplayIntro}
            title="Replay tea-leaf reveal"
            aria-label="Replay tea-leaf reveal"
          >
            <i className="fa-solid fa-wind" />
          </button>

          {currentUser ? (
            <div className="oru-user-pill d-none d-md-inline-flex">
              <i className="fa-regular fa-user" />
              <span>{currentUser.name.split(' ')[0]}</span>
              <button
                type="button"
                className="oru-logout-btn"
                onClick={onLogout}
                title="Logout"
              >
                <i className="fa-solid fa-right-from-bracket" />
              </button>
            </div>
          ) : (
            <div className="oru-auth-group d-none d-md-inline-flex">
              <button type="button" className="oru-auth-link" onClick={onLoginClick}>
                Login
              </button>
              <span className="oru-auth-sep">/</span>
              <button type="button" className="oru-auth-link" onClick={onRegisterClick}>
                Register
              </button>
            </div>
          )}

          {/* Shopping Cart Trigger */}
          <button
            type="button"
            className="oru-cart-btn"
            onClick={onCartClick}
            aria-label={`Open shopping cart with ${cartCount} items`}
          >
            <i className="fa-solid fa-bag-shopping" />
            {cartCount > 0 && <span className="oru-cart-badge">{cartCount}</span>}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className={`oru-hamburger d-lg-none ${mobileMenuOpen ? 'is-open' : ''}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`oru-mobile-drawer d-lg-none ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="oru-mobile-links" aria-label="Mobile navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#pouring" onClick={closeMenu}>The Pour</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="oru-mobile-auth">
          {currentUser ? (
            <button
              type="button"
              className="btn-outline-cream w-100"
              onClick={() => {
                onLogout();
                closeMenu();
              }}
            >
              <i className="fa-solid fa-right-from-bracket" /> Logout ({currentUser.name})
            </button>
          ) : (
            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn-outline-cream flex-fill"
                onClick={() => {
                  onLoginClick();
                  closeMenu();
                }}
              >
                Login
              </button>
              <button
                type="button"
                className="btn-cream-pill flex-fill"
                onClick={() => {
                  onRegisterClick();
                  closeMenu();
                }}
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
