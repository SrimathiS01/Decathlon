import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', textAlign: 'center', padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <h2 style={{ color: '#108910', marginBottom: '8px' }}>✅ Order Placed Successfully</h2>
      <p style={{ marginBottom: '20px' }}>Thank you for your purchase! Your items will be shipped soon.</p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <Link to="/home" style={{ padding: '10px 16px', background: '#0075cc', color: '#fff', textDecoration: 'none', borderRadius: '8px' }}>Go to Home</Link>
        <Link to="/products/shoes" style={{ padding: '10px 16px', background: '#f3f4f6', color: '#333', textDecoration: 'none', borderRadius: '8px' }}>Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;


