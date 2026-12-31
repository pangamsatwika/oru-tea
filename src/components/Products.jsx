import { useState } from 'react';
import ProductCard from './ProductCard';
import { MENU_HIGHLIGHTS } from '../data/products';
import './Products.css';

const CATEGORIES = ['All', 'Signature Tea', 'Black & Green', 'Kadai Snacks'];

function Products({ products, likedIds, onToggleLike, onAddToCart, onBuyNow }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <>
      <section id="products" className="oru-section products-section">
        <div className="container">
          {/* Header Row */}
          <div className="row align-items-end g-4 mb-5">
            <div className="col-lg-6">
              <span className="eyebrow-label">Fresh From the Kadai</span>
              <h2 className="section-heading mb-0">
                Curated brews &amp; <em>warm bites.</em>
              </h2>
            </div>

            <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-lg-4">
                <ProductCard
                  product={product}
                  isLiked={likedIds.includes(product.id)}
                  onToggleLike={onToggleLike}
                  onAddToCart={onAddToCart}
                  onBuyNow={onBuyNow}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="oru-section-divider" />

      {/* Daily Tea Kadai Menu Board */}
      <section id="menu" className="oru-section menu-board-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow-label justify-content-center">Daily Board</span>
            <h2 className="section-heading">
              The tea kadai <em>menu.</em>
            </h2>
            <p className="section-subtitle mx-auto">
              Simple, timeless pours made fresh to order from misty morning mist through warm
              evening drizzle.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {MENU_HIGHLIGHTS.map((column) => (
              <div key={column.title} className="col-lg-5">
                <div className="menu-card">
                  <div className="menu-card-header">
                    <h3>{column.title}</h3>
                    <span>{column.subtitle}</span>
                  </div>

                  <ul className="menu-item-list">
                    {column.items.map((item) => (
                      <li key={item.name} className="menu-item-row">
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.desc}</p>
                        </div>
                        <span className="menu-item-dots" aria-hidden="true" />
                        <span className="menu-item-price">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Products;
