// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import '../styles/OrderForm.css';

// const OrderForm = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const product = state?.product;

//   const [formData, setFormData] = useState({
//     name: '',
//     address: '',
//     city: '',
//     pincode: '',
//     payment: 'COD',
//   });

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Order placed for ${product.name} to ${formData.address}`);
//     navigate('/'); // Redirect to home after confirmation
//   };

//   if (!product) return <p>No product selected.</p>;

//   return (
//     <div className="order-form-container">
//       <h2>Order: {product.name}</h2>
//       <form onSubmit={handleSubmit} className="order-form">
//         <input name="name" placeholder="Full Name" required onChange={handleChange} />
//         <input name="address" placeholder="Address" required onChange={handleChange} />
//         <input name="city" placeholder="City" required onChange={handleChange} />
//         <input name="pincode" placeholder="Pincode" required onChange={handleChange} />
//         <label>Payment Method:</label>
//         <select name="payment" onChange={handleChange}>
//           <option value="COD">Cash on Delivery</option>
//           <option value="UPI">UPI</option>
//           <option value="Card">Credit/Debit Card</option>
//         </select>
//         <button type="submit">Confirm Order</button>
//       </form>
//     </div>
//   );
// };

// export default OrderForm;
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/OrderForm.css';

const OrderForm = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cart = state?.cart || []; // Accept array of products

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
    const productList = cart.map((item) => item.name).join(', ');
    alert(`Order placed for: ${productList}\nShip to: ${formData.address}`);
    navigate('/home');
  };

  if (cart.length === 0) return <p>No products selected for order.</p>;

  return (
    <div className="order-form-container">
      <h2>Confirm Order ({cart.length} Items)</h2>

      <ul className="order-summary">
        {cart.map((item, index) => (
          <li key={index}>
            <strong>{item.name}</strong> - ₹{item.price}
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="order-form">
        <input name="name" placeholder="Full Name" required onChange={handleChange} />
        <input name="address" placeholder="Address" required onChange={handleChange} />
        <input name="city" placeholder="City" required onChange={handleChange} />
        <input name="pincode" placeholder="Pincode" required onChange={handleChange} />
        <label>Payment Method:</label>
        <select name="payment" onChange={handleChange}>
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI</option>
          <option value="Card">Credit/Debit Card</option>
        </select>
        <button type="submit">Confirm Order</button>
      </form>
    </div>
  );
};

export default OrderForm;
