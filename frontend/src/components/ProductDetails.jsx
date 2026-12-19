
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetails.css';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `https://skinpop.onrender.com/api/products/${id}`
        );

        const data = await response.json();

        if (data.success) {
          setProduct(data.product);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <section className="product-details-section">
      <div className="row align-items-center">

        <div className="col-md-6 product-details-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="col-md-6 product-details-info">
          <p className="product-details-brand">{product.brand}</p>

          <h1>{product.name}</h1>

          <h3>₹{product.price}</h3>

          <p className="product-description">
            {product.description}
          </p>

          <p>Available Stock: {product.stock}</p>

          <button
            className="btn btn-dark"
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
          >
            {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>

      </div>
    </section>
  );
};

export default ProductDetails;


