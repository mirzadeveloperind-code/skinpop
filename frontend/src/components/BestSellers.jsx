
import { useState, useEffect } from 'react';
import './Bestsellers.css';
import { Link } from 'react-router-dom';
const imageModules = import.meta.glob(
  '../assets/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    import: 'default'
  }
);
const BestSellers = () => {
  const [activeCategory, setActiveCategory] = useState('Face');

  // Products from MongoDB
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          'https://skinpop.onrender.com/api/products'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        console.error('Product fetching error:', error);
        setError('Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products by category
  const filteredProducts = products.filter(
    (product) => product.category === activeCategory
  );
const getProductImage = (image) => {
  if (!image) return '';

  const filename = image.split('/').pop();

  return imageModules[`../assets/${filename}`] || '';
};
  return (
    <section className="bestsellers-section">
      <div className="container-fluid px-4 px-lg-5">

        <div className="bestsellers-heading">
          <div>
            <div className="section-label">
              <span></span>
              BESTSELLERS
            </div>

            <h2>
              The ones our regulars <strong>restock.</strong>
            </h2>
          </div>

          <a href="/shop" className="shop-all-link">
            Shop All Bestsellers <span>→</span>
          </a>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {['Face', 'Eyes', 'Lips'].map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? 'active' : ''
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products */}
        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p>No products available in this category.</p>
        ) : (
          <div className="row g-4 bestsellers-grid">
            {filteredProducts.map((product) => (
              <div
                className="col-12 col-sm-6 col-lg-3"
                key={product._id}
              >
<Link
  to={`/product/${product._id}`}
  className="product-card text-decoration-none"
>
                  <div className="product-image">

                    <img
                        src={getProductImage(product.image)}
                        alt={product.name}
                        loading="lazy"
                      />

                  </div>

                  <div className="product-info">

                    <p className="product-brand">
                      {product.brand}
                    </p>

                    <h5>{product.name}</h5>

                    <p className="product-price">
                      ₹{product.price}
                    </p>

                  </div>

                </Link>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default BestSellers;



