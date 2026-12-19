
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, clearCart } = useCart();

  const [customer, setCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pinCode: ''
  });

  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting || orderPlaced) return;

    if (cartItems.length === 0) {
      setMessage('Your cart is empty.');
      return;
    }

    try {
      setSubmitting(true);
      setMessage('');

      const response = await fetch('https://skinpop.onrender.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer,
          items: cartItems.map((item) => ({
            productId: item._id,
            quantity: item.quantity
          })),
          paymentMethod: 'COD'
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to place order.');
      }

      setMessage(
        `Order placed successfully! Order ID: ${data.order._id}`
      );

      clearCart();
      setOrderPlaced(true);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container py-5">
      <h2 className="mb-4">Checkout</h2>

      <div className="row g-5">
        <div className="col-md-7">
          <h4 className="mb-3">Billing & Shipping Details</h4>

          <form onSubmit={handleSubmit}>
            {[
              { name: 'fullName', label: 'Full Name', type: 'text' },
              { name: 'email', label: 'Email Address', type: 'email' },
              { name: 'phone', label: 'Phone Number', type: 'tel' },
              { name: 'city', label: 'City', type: 'text' },
              { name: 'pinCode', label: 'PIN Code', type: 'text' }
            ].map((field) => (
              <div className="mb-3" key={field.name}>
                <label className="form-label">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  className="form-control"
                  value={customer[field.name]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}

            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                name="address"
                className="form-control"
                rows="3"
                value={customer.address}
                onChange={handleChange}
                required
              />
            </div>

            <h4 className="mt-4 mb-3">Payment Method</h4>

            <div className="form-check border rounded p-3">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                id="cod"
                defaultChecked
              />
              <label className="form-check-label" htmlFor="cod">
                Cash on Delivery
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-dark mt-4"
              disabled={submitting || orderPlaced || cartItems.length === 0}
            >
              {submitting
                ? 'Placing Order...'
                : orderPlaced
                  ? 'Order Placed Successfully'
                  : 'Place Order'}
            </button>

            {message && (
              <p className="mt-3" role="status">{message}</p>
            )}
          </form>
        </div>

        <div className="col-md-5">
          <div className="border rounded p-4">
            <h4 className="mb-4">Your Order</h4>

            {cartItems.map((item) => (
              <div
                key={item._id}
                className="d-flex justify-content-between mb-3"
              >
                <span>{item.name} × {item.quantity}</span>
                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between">
              <h5>Total</h5>
              <h5>₹{total}</h5>
            </div>

            {orderPlaced && (
              <p className="text-success mt-3">
                Your cart has been cleared successfully!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;

