import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addOrder } from '../redux/ordersSlice';
import { clearCart } from '../redux/cartSlice';
import '../styles/OrderForm.css';

const OrderForm = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = state?.product;
  const cartFromState = Array.isArray(state?.cart) ? state.cart : [];
  const initialItems = (product ? [product] : cartFromState).map((it) => ({
    ...it,
    qty: it.qty || 1,
  }));
  const [items, setItems] = useState(initialItems);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    pincode: '',
    payment: 'COD',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const productList = items.map((item) => `${item.name} x ${item.qty}`).join(', ');
    const order = {
      id: Date.now().toString(),
      items,
      shipping: { ...formData },
      subtotal,
      shippingFee: shipping,
      discount,
      total,
      placedAt: new Date().toISOString()
    };
    dispatch(addOrder(order));
    dispatch(clearCart());
    alert(`Order placed for: ${productList}\nShip to: ${formData.address}`);
    navigate('/order-success');
  };

  if (items.length === 0) return <p>No products selected for order.</p>;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 1),
    0
  );
  const shipping = items.length > 0 ? 49 : 0;
  const discount = subtotal > 3000 ? 200 : 0;
  const total = Math.max(subtotal + shipping - discount, 0);

  const incrementQty = (id) => {
    setItems((prev) => prev.map((it) => (String(it.id) === String(id) ? { ...it, qty: (it.qty || 1) + 1 } : it)));
  };

  const decrementQty = (id) => {
    setItems((prev) => {
      const next = prev
        .map((it) => (String(it.id) === String(id) ? { ...it, qty: (it.qty || 1) - 1 } : it))
        .filter((it) => (it.qty || 0) > 0);
      return next;
    });
  };

  return (
    <div className="order-form-container">
      <h2>Place Order</h2>
      <div className="order-layout">
        <aside className="summary">
          <h3>Order Summary ({items.reduce((n, it) => n + (it.qty || 1), 0)} items)</h3>
          <ul className="order-summary">
            {items.map((item, index) => (
              <li key={index}>
                <img src={item.image} alt={item.name} />
                <div>
                  <div className="title-row">
                    <strong>{item.name}</strong>
                    <span className="qty-controls">
                      <button type="button" className="qty-btn" onClick={() => decrementQty(item.id)}>-</button>
                      <span className="qty-value">{item.qty || 1}</span>
                      <button type="button" className="qty-btn" onClick={() => incrementQty(item.id)}>+</button>
                    </span>
                  </div>
                  <div className="line-total">₹{item.price * (item.qty || 1)}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="totals">
            <div className="row"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
            <div className="row"><span>Discount</span><span className="discount">-₹{discount}</span></div>
            <div className="row total"><span>Total</span><span>₹{total}</span></div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="order-form">
          <h3>Shipping Details</h3>
          <input name="name" placeholder="Full Name" required onChange={handleChange} />
          <input name="address" placeholder="Address" required onChange={handleChange} />
          <input name="city" placeholder="City" required onChange={handleChange} />
          <input name="pincode" placeholder="Pincode" required onChange={handleChange} />

          <h3>Payment</h3>
          <select name="payment" onChange={handleChange}>
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="Card">Credit/Debit Card</option>
          </select>
          <button type="submit">Confirm Order (₹{total})</button>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
