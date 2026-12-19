
import './Footer.css';
import logo from '../assets/logo.png';

function Footer() {
  return (
    <footer className="skinpop-footer">
      <div className="footer-container">

        {/* Newsletter */}
        <div className="footer-newsletter">
          <img src={logo} alt="SkinPop Logo" className="footer-logo" />

          <h3>The Beauty Edit, every other Sunday</h3>

          <p>
            New shades, beauty tips and exclusive offers.
            Get 15% off your first order.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              required
            />
            <button type="submit">
              Subscribe <span>→</span>
            </button>
          </form>

          <small>Unsubscribe in one click, any time.</small>
        </div>

        {/* Shop */}
        <div className="footer-column">
          <h4>SHOP</h4>
          <a href="/face">Face</a>
          <a href="/eyes">Eyes</a>
          <a href="/lips">Lips</a>
          <a href="/cheeks">Cheeks</a>
          <a href="/sets">Sets & Gifts</a>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h4>SERVICES</h4>
          <a href="/shade-finder">Shade Finder</a>
          <a href="/makeover">Book a Makeover</a>
          <a href="/tutorials">Tutorials</a>
          <a href="/insider">SkinPop Insider</a>
        </div>

        {/* Help */}
        <div className="footer-column">
          <h4>HELP</h4>
          <a href="/account">My Account</a>
          <a href="/shipping">Shipping & Returns</a>
          <a href="/wishlist">Wishlist</a>
          <a href="mailto:hello@skinpop.com">hello@skinpop.com</a>
        </div>

        {/* About */}
        <div className="footer-column">
          <h4>STUDIO</h4>
          <a href="/about">About Us</a>
          <a href="/brands">All Brands</a>
          <a href="/careers">Careers</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 SkinPop. All rights reserved.</p>
        <p>Made for your beauty.</p>
      </div>
    </footer>
  );
}

export default Footer;

