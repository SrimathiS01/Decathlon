import React from 'react';
import '../styles/ProductPage.css';

const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>
      <p className="offer">{product.offer}</p>
      <p className="stock">Available: {product.quantity}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
