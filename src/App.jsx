import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TeaAnimation from './components/TeaAnimation';
import About from './components/About';
import Products from './components/Products';
import Cart from './components/Cart';
import Login from './components/Login';
import Register from './components/Register';
import Footer from './components/Footer';
import { PRODUCTS } from './data/products';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [likedIds, setLikedIds] = useState([1, 5]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [authModal, setAuthModal] = useState(null); // 'login' | 'register' | null
  const [currentUser, setCurrentUser] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [introKey, setIntroKey] = useState(0);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to your tea basket`);
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    setIsCartOpen(true);
  };

  const handleOrderBrewById = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      handleAddToCart(product);
    }
  };

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: nextQty } : item)),
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast('Tea basket cleared');
  };

  const handleCheckoutSuccess = () => {
    setCartItems([]);
    setIsCartOpen(false);
    showToast('Order placed! Fresh chai is being poured for you.');
  };

  const handleToggleLike = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setLikedIds((prev) => {
      const alreadyLiked = prev.includes(productId);
      if (alreadyLiked) {
        showToast(`Removed ${product?.name || 'item'} from favorites`);
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved ${product?.name || 'item'} to favorites`);
      return [...prev, productId];
    });
  };

  const handleOrderNowScroll = () => {
    const section = document.getElementById('products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreMoreScroll = () => {
    const section = document.getElementById('pouring');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setAuthModal(null);
    showToast(`Welcome back, ${user.name}!`);
  };

  const handleRegisterSuccess = (user) => {
    setCurrentUser(user);
    setAuthModal(null);
    showToast(`Account created — welcome to Orū Tea, ${user.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast('Signed out safely');
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroKey((prev) => prev + 1);
  };

  return (
    <div className="oru-app">
      <Navbar
        cartCount={totalCartCount}
        onCartClick={() => setIsCartOpen(true)}
        onLoginClick={() => setAuthModal('login')}
        onRegisterClick={() => setAuthModal('register')}
        currentUser={currentUser}
        onLogout={handleLogout}
        onReplayIntro={handleReplayIntro}
      />

      <main>
        <Hero
          key={introKey}
          onOrderNow={handleOrderNowScroll}
          onExploreMore={handleExploreMoreScroll}
        />

        <div className="oru-section-divider" />

        <TeaAnimation onOrderBrew={handleOrderBrewById} />

        <div className="oru-section-divider" />

        <About />

        <div className="oru-section-divider" />

        <Products
          products={PRODUCTS}
          likedIds={likedIds}
          onToggleLike={handleToggleLike}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckoutSuccess={handleCheckoutSuccess}
      />

      <Login
        isOpen={authModal === 'login'}
        onClose={() => setAuthModal(null)}
        onSwitchToRegister={() => setAuthModal('register')}
        onLoginSuccess={handleLoginSuccess}
      />

      <Register
        isOpen={authModal === 'register'}
        onClose={() => setAuthModal(null)}
        onSwitchToLogin={() => setAuthModal('login')}
        onRegisterSuccess={handleRegisterSuccess}
      />

      {toastMessage && (
        <div className="oru-toast" role="status" aria-live="polite">
          <i className="fa-solid fa-leaf" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
