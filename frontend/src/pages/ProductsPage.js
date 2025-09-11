import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { allProducts } from '../data/products';
import '../styles/ProductPage.css';



const ProductsPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  
  // Gender filter state - only for shoes and sports-dress
  const [selectedGender, setSelectedGender] = useState('All');
  const showGenderFilter = category === 'shoes' || category === 'sports-dress';

  // Filter products by category and gender (if applicable)
  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = product.category === category.toLowerCase();
    if (showGenderFilter) {
      const genderMatch = selectedGender === 'All' || product.gender === selectedGender;
      return categoryMatch && genderMatch;
    }
    return categoryMatch;
  });

  const handleAddToCart = (product) => {
    // For products with sizes, redirect to detail page for size selection
    if (product.sizes) {
      navigate(`/product/${product.id}`);
      return;
    }

    // Check current count before adding
    const existingItem = cartItems.find(item => 
      String(item.id) === String(product.id) && 
      (item.selectedSize || '') === (product.selectedSize || '')
    );
    const currentCount = existingItem ? existingItem.qty : 0;
    const newCount = currentCount + 1;

    // Stock validation for products without sizes
    const inStock = product.quantity || 0;
    if (newCount > inStock) {
      alert(`Only ${inStock} item(s) of "${product.name}" are in stock.`);
      return;
    }

    dispatch(addToCart(product));
    alert(`${product.name} added to cart! (Total: ${newCount})`);
  };

  const handleOrder = (product) => {
    navigate('/order', { state: { product } }); // Go to OrderForm page
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-page">
      <h2>{category.replace('-', ' ').toUpperCase()}</h2>
      
      {/* Gender Filter - Only for shoes and sports-dress */}
      {showGenderFilter && (
        <div className="filter-section">
          <h3>Filter by Gender:</h3>
          <div className="gender-filters">
            {['All', 'Men', 'Women'].map((gender) => (
              <button
                key={gender}
                className={`gender-filter-btn ${selectedGender === gender ? 'active' : ''}`}
                onClick={() => setSelectedGender(gender)}
              >
                {gender}
              </button>
            ))}
          </div>
          <p className="filter-results">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            {selectedGender !== 'All' && ` for ${selectedGender}`}
          </p>
        </div>
      )}
      
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((prod) => (
            <div className="product-card" key={prod.id} onClick={() => handleProductClick(prod)}>
              <img src={prod.image} alt={prod.name} />
              <h3>{prod.name}</h3>
              <p className="price">₹{prod.price}</p>
              <p className="offer">{prod.offer}</p>
              <div className="button-group">
                <button className="add-btn" onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(prod);
                }}>
                  Add to Cart
                </button>
                <button className="order-btn" onClick={(e) => {
                  e.stopPropagation();
                  handleOrder(prod);
                }}>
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
