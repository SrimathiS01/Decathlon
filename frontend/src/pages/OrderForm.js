import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addOrder } from '../redux/ordersSlice';
import { clearCart } from '../redux/cartSlice';
import { allProducts } from '../data/products';
import '../styles/OrderForm.css';
import '../styles/UpiPayment.css';
import MessageBar from '../components/MessageBar';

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
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [selectedUpiApp, setSelectedUpiApp] = useState('');
  const [showQrCode, setShowQrCode] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === 'payment' && e.target.value !== 'UPI') {
      setSelectedUpiApp('');
      setShowQrCode(false);
    }
  };

  const handleUpiAppSelect = (app) => {
    setSelectedUpiApp(app);
    setShowQrCode(true);
  };

  const generateUpiUrl = () => {
    const upiId = 'srimathis919@okaxis'; // Your original UPI ID
    const amount = total;
    const note = `Payment for Decathlon Order #${Date.now()}`;
    
    return `upi://pay?pa=${upiId}&am=${amount}&tn=${encodeURIComponent(note)}&mc=0000&tr=TXN${Date.now()}`;
  };

  const generateQrCodeUrl = () => {
    const upiUrl = generateUpiUrl();
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;
  };

  const validate = () => {
    const next = {};
    if (!formData.name || formData.name.trim().length < 3) next.name = 'Enter your full name (min 3 characters).';
    if (!formData.address || formData.address.trim().length < 10) next.address = 'Enter a valid address (min 10 characters).';
    if (!formData.city || formData.city.trim().length < 2) next.city = 'Enter a valid city.';
    if (!/^[1-9][0-9]{5}$/.test(String(formData.pincode || ''))) next.pincode = 'Enter a valid 6-digit pincode.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage('Please fix the highlighted shipping details.');
      setMessageType('error');
      return;
    }
    // Stock validation before placing order
    const overLimit = items.find((it) => {
      const productData = allProducts.find(p => p.id === it.id);
      let availableStock;
      
      // Check stock based on size or general quantity
      if (it.selectedSize && productData && productData.sizeStock) {
        availableStock = productData.sizeStock[it.selectedSize];
      } else {
        availableStock = it.quantity || 0;
      }
      
      return (it.qty || 1) > availableStock;
    });
    
    if (overLimit) {
      // Do not reveal stock numbers to the user
      setMessage(`Selected quantity for "${overLimit.name}${overLimit.selectedSize ? ` (Size: ${overLimit.selectedSize})` : ''}" exceeds availability. Reduce quantity to continue.`);
      setMessageType('error');
      return;
    }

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
    setMessage(`Order placed for: ${productList}\nShip to: ${formData.address}`);
    setMessageType('success');
    // Remove alert and navigate after showing message
    setTimeout(() => {
      setMessage('');
      navigate('/order-success');
    }, 4000);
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
    setItems((prev) => prev.map((it) => {
      if (String(it.id) !== String(id)) return it;
      
      const productData = allProducts.find(p => p.id === it.id);
      let availableStock;
      
      // Check stock based on size or general quantity
      if (it.selectedSize && productData && productData.sizeStock) {
        availableStock = productData.sizeStock[it.selectedSize];
      } else {
        availableStock = it.quantity || 0;
      }
      
      const nextQty = (it.qty || 1) + 1;
      if (nextQty > availableStock) {
        // Do not show precise stock counts
        setMessage(`Selected quantity for "${it.name}${it.selectedSize ? ` (Size: ${it.selectedSize})` : ''}" exceeds availability.`);
        setMessageType('warning');
        return it;
      }
      return { ...it, qty: nextQty };
    }));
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
          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" placeholder="e.g., John Doe" className={errors.name ? 'invalid' : ''} onChange={handleChange} />
            {errors.name && <div className="error-text">{errors.name}</div>}
          </div>
          <div className="field">
            <label htmlFor="address">Address</label>
            <input id="address" name="address" placeholder="Street, Area, Landmark" className={errors.address ? 'invalid' : ''} onChange={handleChange} />
            {errors.address && <div className="error-text">{errors.address}</div>}
          </div>
          <div className="field">
            <label htmlFor="city">City</label>
            <input id="city" name="city" placeholder="City" className={errors.city ? 'invalid' : ''} onChange={handleChange} />
            {errors.city && <div className="error-text">{errors.city}</div>}
          </div>
          <div className="field">
            <label htmlFor="pincode">Pincode</label>
            <input id="pincode" name="pincode" placeholder="6-digit pincode" className={errors.pincode ? 'invalid' : ''} onChange={handleChange} />
            {errors.pincode && <div className="error-text">{errors.pincode}</div>}
          </div>

          <h3>Payment</h3>
          <select name="payment" onChange={handleChange}>
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI</option>
          </select>

          {formData.payment === 'UPI' && (
            <div className="upi-payment-section">
              <h4>Select UPI App</h4>
              <div className="upi-apps">
                <button 
                  type="button" 
                  className={`upi-app-btn ${selectedUpiApp === 'gpay' ? 'selected' : ''}`}
                  onClick={() => handleUpiAppSelect('gpay')}
                >
                  <img src="https://developers.google.com/pay/api/images/brand-guidelines/google-pay-mark.png" alt="GPay" width="40" height="40" />
                  GPay
                </button>
                <button 
                  type="button" 
                  className={`upi-app-btn ${selectedUpiApp === 'phonepe' ? 'selected' : ''}`}
                  onClick={() => handleUpiAppSelect('phonepe')}
                >
                  <img src="https://logos-world.net/wp-content/uploads/2022/02/PhonePe-Logo.png" alt="PhonePe" width="40" height="40" />
                  PhonePe
                </button>
              </div>

              {showQrCode && selectedUpiApp && (
                <div className="qr-code-section">
                  <h4>Scan QR Code to Pay ₹{total}</h4>
                  <div className="qr-code-container">
                    <img 
                      src={generateQrCodeUrl()} 
                      alt="UPI Payment QR Code"
                      className="qr-code"
                    />
                    <p>Scan this QR code with any UPI app to complete payment</p>
                    <div className="payment-details">
                      <p><strong>Amount:</strong> ₹{total}</p>
                      <p><strong>UPI ID:</strong> srimathis919@okaxis</p>
                      <p><strong>Merchant:</strong> Srimathi - Decathlon Store</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <button type="submit">Confirm Order (₹{total})</button>
        </form>
      </div>
      <MessageBar message={message} type={messageType} onClose={() => setMessage('')} />
    </div>
  );
};

export default OrderForm;
