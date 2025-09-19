import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart, removeFromCart, incrementQty, decrementQty } from '../redux/cartSlice';
import { allProducts } from '../data/products';
import '../styles/CartPage.css';
import MessageBar from '../components/MessageBar';

const CartPage = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const shipping = items.length > 0 ? 49 : 0;
  const discount = subtotal > 3000 ? 200 : 0;
  const total = Math.max(subtotal + shipping - discount, 0);

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      setMessage('Your cart is empty.');
      return;
    }
    navigate('/order', { state: { cart: items } });
  };

  const tryIncrement = (item) => {
    const productData = allProducts.find(p => p.id === item.id);
    let availableStock;
    
    // Check stock based on size or general quantity
    if (item.selectedSize && productData && productData.sizeStock) {
      availableStock = productData.sizeStock[item.selectedSize];
    } else {
      availableStock = item.quantity || 0;
    }
    
    const nextQty = (item.qty || 1) + 1;
    if (nextQty > availableStock) {
      setMessage(`Only ${availableStock} item(s) of "${item.name}${item.selectedSize ? ` (Size: ${item.selectedSize})` : ''}" are in stock.`);
      return;
    }
    dispatch(incrementQty({ id: item.id, selectedSize: item.selectedSize }));
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item, index) => (
              <div className="cart-item" key={`${item.id}-${item.selectedSize || 'no-size'}-${index}`}>
                <img src={item.image} alt={item.name} />
                <div className="item-info">
                  <h4>{item.name}</h4>
                  {item.selectedSize && (
                    <p className="item-size">Size: {item.selectedSize}</p>
                  )}
                  <p className="offer">{item.offer}</p>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => dispatch(decrementQty({ id: item.id, selectedSize: item.selectedSize }))}>-</button>
                    <span className="qty-value">{item.qty || 1}</span>
                    <button className="qty-btn" onClick={() => tryIncrement(item)}>+</button>
                  </div>
                  <div className="price-row">
                    <span className="price">₹{item.price * (item.qty || 1)}</span>
                    <button className="remove-btn" onClick={() => dispatch(removeFromCart({ id: item.id, selectedSize: item.selectedSize }))}>Remove</button>
                  </div>
                  {/* <div className="stock-note">In stock: {item.quantity || 0}</div> */}
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>Price Details</h3>
            <div className="summary-row">
              <span>Subtotal ({items.reduce((n, it) => n + (it.qty || 1), 0)} items)</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="summary-row">
              <span>Discount</span>
              <span className="discount">-₹{discount}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button className="primary-btn" onClick={handlePlaceOrder}>Place Order</button>
            <button className="secondary-btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
          </aside>
        </div>
      )}
      <MessageBar message={message} onClose={() => setMessage('')} />
    </div>
  );
};

export default CartPage;
