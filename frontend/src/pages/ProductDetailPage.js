import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { allProducts } from '../data/products';
import '../styles/ProductPage.css';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedSize, setSelectedSize] = useState('');
  const cartItems = useSelector((state) => state.cart.items);

  const product = allProducts.find(prod => prod.id === productId);

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="product-not-found">
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <button onClick={() => navigate(-1)} className="back-btn">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size before adding to cart');
      return;
    }
    
    const productToAdd = product.sizes ? { ...product, selectedSize } : product;
    
    // Check current count before adding
    const existingItem = cartItems.find(item => 
      String(item.id) === String(productToAdd.id) && 
      (item.selectedSize || '') === (productToAdd.selectedSize || '')
    );
    const currentCount = existingItem ? existingItem.qty : 0;
    const newCount = currentCount + 1;
    
    // Check stock based on size or general quantity
    let availableStock;
    if (product.sizes && selectedSize && product.sizeStock) {
      availableStock = product.sizeStock[selectedSize];
    } else {
      availableStock = product.quantity || 0;
    }
    
    if (newCount > availableStock) {
      alert(`Only ${availableStock} item(s) of "${product.name}${selectedSize ? ` (Size: ${selectedSize})` : ''}" are in stock.`);
      return;
    }
    
    dispatch(addToCart(productToAdd));
    alert(`${product.name}${selectedSize ? ` (Size: ${selectedSize})` : ''} added to cart! (Total: ${newCount})`);
  };

  const handleOrder = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size before ordering');
      return;
    }
    
    const productToOrder = product.sizes ? { ...product, selectedSize } : product;
    navigate('/order', { state: { product: productToOrder } });
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="product-detail-page">
      <button onClick={handleBack} className="back-btn">
        ← Back to Products
      </button>
      
      <div className="product-detail-container">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} className="product-detail-image" />
        </div>
        
        <div className="product-info-section">
          <h1 className="product-detail-title">{product.name}</h1>
          <p className="product-category">Category: {product.category.replace('-', ' ').toUpperCase()}</p>
          
          <div className="price-section">
            <span className="product-detail-price">₹{product.price}</span>
            <span className="product-offer">{product.offer}</span>
          </div>
          
          {product.sizes ? (
            <div className="size-selection">
              <h3>Select Size</h3>
              <div className="size-options">
                {product.sizes.map((size) => {
                  const stockForSize = product.sizeStock ? product.sizeStock[size] : 0;
                  const isOutOfStock = stockForSize <= 0;
                  return (
                    <button
                      key={size}
                      className={`size-option ${selectedSize === size ? 'selected' : ''} ${isOutOfStock ? 'out-of-stock' : ''}`}
                      onClick={() => !isOutOfStock && setSelectedSize(size)}
                      disabled={isOutOfStock}
                    >
                      {size}
                      <span className="size-stock">({stockForSize})</span>
                    </button>
                  );
                })}
              </div>
              {selectedSize && (
                <div className="selected-size-info">
                  <p className="selected-size">Selected: {selectedSize}</p>
                  <p className="selected-size-stock">
                    Stock: {product.sizeStock ? product.sizeStock[selectedSize] : 0} available
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="stock-info">
              <p className="stock-status">
                {product.quantity > 0 ? (
                  <span className="in-stock">✓ In Stock ({product.quantity} available)</span>
                ) : (
                  <span className="out-of-stock">✗ Out of Stock</span>
                )}
              </p>
            </div>
          )}
          
          <div className="product-description">
            <h3>Product Description</h3>
            <p>
              High-quality {product.category.replace('-', ' ')} designed for sports and fitness activities. 
              Perfect for athletes and fitness enthusiasts who demand performance and comfort.
            </p>
            <ul className="product-features">
              <li>Premium quality materials</li>
              <li>Comfortable fit</li>
              <li>Durable construction</li>
              <li>Easy to maintain</li>
            </ul>
          </div>
          
          <div className="action-buttons">
            <button 
              className="add-to-cart-btn" 
              onClick={handleAddToCart}
              disabled={product.quantity === 0}
            >
              Add to Cart
            </button>
            <button 
              className="order-now-btn" 
              onClick={handleOrder}
              disabled={product.quantity === 0}
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
