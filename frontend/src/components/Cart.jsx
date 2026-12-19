
import { useCart } from '../context/CartContext';
import './Cart.css';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
const navigate = useNavigate();
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section">
      <h2>My Shopping Bag</h2>

      {cartItems.length === 0 ? (
        <p>Your shopping bag is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item-row" key={item._id}>
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cart-item-info">
                <h5>{item.name}</h5>
                <p>₹{item.price}</p>

                <div className="cart-quantity">
                  <button onClick={() => updateQuantity(item._id, -1)}>
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => updateQuantity(item._id, 1)}>
                    +
                  </button>
                </div>

                <button
                  className="cart-remove"
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>

              <div className="cart-item-subtotal">
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h4>Total: ₹{total}</h4>
           <button
              className="btn btn-dark mt-2"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default Cart;

