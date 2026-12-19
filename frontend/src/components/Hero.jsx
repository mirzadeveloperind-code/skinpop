
import React, { useState } from 'react';
import './Hero.css';

import banner1 from '../assets/banner1.webp';
import banner2 from '../assets/banner2.webp';
import banner3 from '../assets/banner3.webp';

const looks = [
  {
    name: 'Rose Clay',
    subtitle: 'THE SPRING LOOKS',
    heading: <>Soft colour,<br />beautifully <strong>you.</strong></>,
    image: banner1,
    total: '$92',
    products: [
      {
        name: 'Satin Lip Colour',
        shade: 'Rose Clay',
        price: '$26',
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400'
      },
      {
        name: 'Cream Blush',
        shade: 'Petal',
        price: '$24',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400'
      },
      {
        name: 'Foundation',
        shade: '12N',
        price: '$42',
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'
      }
    ]
  },
  {
    name: 'Peach Silk',
    subtitle: 'THE PEACH COLLECTION',
    heading: <>Find your <strong>shade,</strong><br />wear it all day.</>,
    image: banner2,
    total: '$106',
    products: [
      {
        name: 'Satin Lip Colour',
        shade: 'Peach Silk',
        price: '$26',
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400'
      },
      {
        name: 'Soft Focus Palette',
        shade: '9 shades',
        price: '$48',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400'
      },
      {
        name: 'Cloud Powder Brush',
        shade: 'No. 102',
        price: '$32',
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400'
      }
    ]
  },
  {
    name: 'Cinnamon',
    subtitle: 'THE CINNAMON EDIT',
    heading: <>Warm tones,<br /><strong>endless</strong> beauty.</>,
    image: banner3,
    total: '$116',
    products: [
      {
        name: 'Satin Lip Colour',
        shade: 'Cinnamon',
        price: '$26',
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400'
      },
      {
        name: 'Eye Palette',
        shade: '9 shades',
        price: '$48',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400'
      },
      {
        name: 'Foundation',
        shade: '24W',
        price: '$42',
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'
      }
    ]
  }
];

const tickerMessages = [
  'Shades for every skin tone, Fair to Deep',
  'Shade Match in two minutes',
  'Vegan, cruelty-free formulas',
  '30 brands at one counter',
  'Free makeovers with SkinPop',
  'Earn Insider points on every order'
];

function Hero() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [added, setAdded] = useState(false);

  const activeLook = looks[activeIndex];

  const changeSlide = (index) => {
    setActiveIndex((index + looks.length) % looks.length);
    setAdded(false);
  };

  return (
    <>
      {/* HERO SLIDER */}
      <section className="beauty-hero">

        <img
          className="beauty-hero-bg"
          src={activeLook.image}
          alt={`${activeLook.name} makeup collection`}
        />

        <div className="beauty-hero-overlay"></div>

        <div className="beauty-hero-content">

          {/* LEFT CONTENT */}
          <div className="hero-copy">

            <p className="hero-eyebrow">
              <i className="bi bi-stars"></i>
              {activeLook.subtitle}
            </p>

            <h1>{activeLook.heading}</h1>

            <p className="hero-description">
              Discover beautiful makeup shades and everyday
              essentials made to celebrate your natural beauty.
            </p>

            <div className="hero-actions">

              <a href="/shop" className="hero-primary-btn">
                Shop Makeup
                <i className="bi bi-arrow-right"></i>
              </a>

              <a href="/shade-finder" className="hero-secondary-btn">
                <i className="bi bi-emoji-smile"></i>
                Find My Shade
              </a>

            </div>
          </div>

          {/* RIGHT PRODUCT CARD */}
          <div className="shop-look-card">

            <div className="shop-look-heading">
              <h3>Shop the look</h3>

              <span>
                <i className="bi bi-circle-fill"></i>
                {activeLook.name} · 3 products
              </span>
            </div>

            <div className="look-products">

              {activeLook.products.map((product) => (
                <div className="look-product" key={product.name}>

                  <div className="look-product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                    />
                  </div>

                  <h4>{product.name}</h4>

                  <div className="look-product-details">
                    <span>{product.shade}</span>
                    <strong>{product.price}</strong>
                  </div>

                </div>
              ))}

            </div>

            <button
              className="add-look-btn"
              onClick={() => setAdded(true)}
            >
              <i className="bi bi-bag"></i>
              {added ? 'Look added!' : `Add the Look · ${activeLook.total}`}
            </button>

          </div>

          {/* SLIDER CONTROLS */}
          <div className="hero-slider-controls">

            <div className="shade-options">

              {looks.map((look, index) => (
                <button
                  key={look.name}
                  className={`shade-option ${activeIndex === index ? 'active' : ''}`}
                  onClick={() => changeSlide(index)}
                >
                  <span className={`shade-dot shade-${index}`}></span>
                  {look.name}
                </button>
              ))}

            </div>

            <button
              className="slider-arrow"
              onClick={() => changeSlide(activeIndex - 1)}
              aria-label="Previous slide"
            >
              <i className="bi bi-arrow-left"></i>
            </button>

            <button
              className="slider-arrow"
              onClick={() => changeSlide(activeIndex + 1)}
              aria-label="Next slide"
            >
              <i className="bi bi-arrow-right"></i>
            </button>

          </div>

        </div>
      </section>

      {/* SCROLLING BRAND TICKER */}
      <div className="brand-ticker">
        <div className="ticker-track">

          {[0, 1].map((copy) => (
            <div
              className="ticker-content"
              key={copy}
              aria-hidden={copy === 1 ? 'true' : undefined}
            >
              {tickerMessages.map((message) => (
                <React.Fragment key={message}>
                  <span>{message}</span>
                  <b>✦</b>
                </React.Fragment>
              ))}
            </div>
          ))}

        </div>
      </div>
    </>
  );
}

export default Hero;
