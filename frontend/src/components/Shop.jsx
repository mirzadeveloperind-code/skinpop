
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Shop.css';

const API_URL = 'https://skinpop.onrender.com';

const categories = [
  'All',
  'Face',
  'Eyes',
  'Lips',
  'Cheeks',
  'Brushes',
  'Sets & Gifts',
];

const imageModules = import.meta.glob(
  '../assets/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
);

function getProductImage(image) {
  if (!image) return '';

  if (image.startsWith('http')) return image;

  const filename = image.split('/').pop();
  const localImage = imageModules[`../assets/${filename}`];

  if (localImage) return localImage;

  const imagePath = image.startsWith('/uploads/')
    ? image
    : `/uploads/${filename}`;

  return `${API_URL}${imagePath}`;
}

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const activeCategory = searchParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
          throw new Error('Unable to fetch products');
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error(err);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' ||
        product.category?.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        product.name?.toLowerCase().includes(search.toLowerCase()) ||
        product.brand?.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, search]);

  function selectCategory(category) {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  return (
    <main className="shop-page container py-5">
      <div className="shop-heading">
        <p className="shop-eyebrow">DISCOVER SKINPOP</p>
        <h1>Shop <strong>Makeup</strong></h1>
        <p>Find your favourites and create your own look.</p>
      </div>

      <div className="shop-controls">
        <div className="shop-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? 'active' : ''}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="shop-search"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search products"
        />
      </div>

      {loading ? (
        <p className="shop-message">Loading products...</p>
      ) : error ? (
        <p className="shop-message">{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p className="shop-message">No products found.</p>
      ) : (
        <>
          <p className="shop-result-count">
            Showing {filteredProducts.length} products
          </p>

          <div className="shop-product-grid">
            {filteredProducts.map((product) => (
              <article className="shop-product-card" key={product._id}>
                <Link
                  to={`/product/${product._id}`}
                  className="shop-product-image"
                >
                  <img
                    src={getProductImage(product.image)}
                    alt={product.name}
                    loading="lazy"
                  />
                </Link>

                <div className="shop-product-info">
                  <p>{product.brand || 'SkinPop'}</p>

                  <Link to={`/product/${product._id}`}>
                    <h3>{product.name}</h3>
                  </Link>

                  <strong>₹{product.price}</strong>

                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => addToCart(product)}
                  >
                    {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default Shop;

