import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { allProducts } from '../data/products';
import '../styles/ProductPage.css';



const ProductsPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const filteredProducts = allProducts.filter(
    (product) => product.category === category.toLowerCase()
  );

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    alert(`${product.name} added to cart`);
  };

  const handleOrder = (product) => {
    navigate('/order', { state: { product } }); // Go to OrderForm page
  };

  return (
    <div className="product-page">
      <h2>{category.replace('-', ' ').toUpperCase()}</h2>
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((prod) => (
            <div className="product-card" key={prod.id}>
              <img src={prod.image} alt={prod.name} />
              <h3>{prod.name}</h3>
              <p className="price">₹{prod.price}</p>
              <p className="offer">{prod.offer}</p>
              <p className="stock">Available: {prod.quantity}</p>
              <div className="button-group">
                <button className="add-btn" onClick={() => handleAddToCart(prod)}>
                  Add to Cart
                </button>
                <button className="order-btn" onClick={() => handleOrder(prod)}>
                  Order Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
