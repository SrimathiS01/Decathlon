import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { allProducts } from '../data/products';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResults = () => {
  const q = useQuery().get('q') || '';
  const query = q.trim().toLowerCase();

  const results = query
    ? allProducts.filter((p) =>
        [p.name, p.category].some((field) =>
          String(field).toLowerCase().includes(query)
        )
      )
    : [];

  return (
    <div className="search-results container" style={{ padding: '20px' }}>
      <h2>Search Results for "{q}"</h2>
      {results.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {results.map((prod) => (
            <div className="product-card" key={prod.id}>
              <img src={prod.image} alt={prod.name} />
              <h3>{prod.name}</h3>
              <p className="price">₹{prod.price}</p>
              <p className="offer">{prod.offer}</p>
              <Link to={`/products/${prod.category}`}>View Category</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;


