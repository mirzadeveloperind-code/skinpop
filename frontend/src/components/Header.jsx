
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import logo from '../assets/logo.png';
import './Header.css';

function Header() {
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <div className="announcement-bar">
        <div className="container-fluid px-lg-5">
          <div className="announcement-content">
            <div className="announcement-left">
              <i className="bi bi-gift"></i>
              <p>Free shipping over ₹999 · Free samples with every order</p>
            </div>

            <div className="announcement-right">
              <Link to="/shop">
                <i className="bi bi-brush"></i> Explore Makeup
              </Link>
            </div>
          </div>
        </div>
      </div>

      <header className="main-header">
        <div className="header-inner">

          <div className="header-search">
            <i className="bi bi-search"></i>
            <input type="text" placeholder="Search makeup" />
          </div>

          <nav className="header-nav header-nav-left">
            <Link to="/">Home</Link>
            <Link to="/shop?category=Face">Face</Link>
            <Link to="/shop?category=Eyes">Eyes</Link>
            <Link to="/shop?category=Lips">Lips</Link>
          </nav>

          <Link to="/" className="header-logo">
            <img src={logo} alt="SkinPop Cosmetics" />
          </Link>

          <nav className="header-nav header-nav-right">
            <Link to="/shop?category=Cheeks">Cheeks</Link>
            <Link to="/shop">Shop All</Link>
          </nav>

          <div className="header-actions">
            <Link to="/cart" className="bag-button" aria-label={`Shopping bag with ${cartCount} items`}>
              <i className="bi bi-bag"></i>
              <strong>Bag</strong>
              <span className="bag-count">{cartCount}</span>
            </Link>
          </div>

        </div>
      </header>
    </>
  );
}

export default Header;
