
import { Link } from 'react-router-dom';
import './Category.css';

import faceImage from '../assets/face.webp';
import eyesImage from '../assets/eyes.webp';
import lipsImage from '../assets/lips.webp';
import cheeksImage from '../assets/cheeks.webp';
import brushesImage from '../assets/brushes.webp';
import setsImage from '../assets/sets.webp';

const categories = [
  { name: 'Face', count: '214 products', image: faceImage },
  { name: 'Eyes', count: '168 products', image: eyesImage },
  { name: 'Lips', count: '196 products', image: lipsImage },
  { name: 'Cheeks', count: '92 products', image: cheeksImage },
  { name: 'Brushes', count: '64 products', image: brushesImage },
  { name: 'Sets & Gifts', count: '38 products', image: setsImage },
];

function Category() {
  return (
    <section className="category-section">
      <div className="category-heading">
        <div>
          <p className="category-eyebrow">— SHOP BY CATEGORY</p>
          <h2>
            Everything for <strong>face, eyes and lips.</strong>
          </h2>
        </div>

        <Link to="/shop" className="shop-all-link">
          Shop All Makeup <i className="bi bi-arrow-right"></i>
        </Link>
      </div>

      <div className="container category-grid">
        {categories.map((category) => (
          <Link
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            className="category-item"
            key={category.name}
          >
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>

            <h3>{category.name}</h3>
            <p>{category.count}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Category;
