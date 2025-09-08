import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const categories = [
  {
    name: 'Sports Dress',
    image: 'https://www.pngall.com/wp-content/uploads/2016/09/Sports-Wear-Transparent.png',
    path: '/products/sports-dress'
  },
  {
    name: 'Shoes',
    image: 'https://tse2.mm.bing.net/th/id/OIP.tAZtpLwas9yqBLsTpL9-5QHaEK?pid=Api&P=0&h=180',
    path: '/products/shoes'
  },
  {
    name: 'Water Bottle',
    image: 'https://m.media-amazon.com/images/I/4121l07JxoL._UF1000,1000_QL80_.jpg',
    path: '/products/water-bottle'
  },
  {
    name: 'Balls',
    image: 'https://media.istockphoto.com/photos/balls-picture-id497813916?k=6&m=497813916&s=170667a&w=0&h=PkfoLhLE5BWnEJki6ulXGY7NrlDpz0711vGw9T-o8zo=',
    path: '/products/ball'
  },
  {
    name: 'Bat',
    image: 'https://tse1.mm.bing.net/th/id/OIP.1Cq3IDsfWOyYw0gFE9PJ2AHaEK?pid=Api&P=0&h=180',
    path: '/products/bat'
  },
  {
    name: 'Bag',
    image: 'https://tse1.mm.bing.net/th/id/OIP.1FutOEa_DGT6Ooo0yaV3zwHaFe?pid=Api&P=0&h=180',
    path: '/products/Bag'
  },
];

const HomePage = () => {
  return (
    <div className="homepage">
      <header className="navbar">
        <div className="logo">Welcome Sports shop</div>
        <nav>
          <Link to="/home">Home</Link>
          <Link to="/categories">Category</Link>
          <Link to="/about">About</Link>
          <Link to="/login">Login</Link>
          <Link to="/">Register</Link>
          <Link to="/liked">Liked Items</Link>
          <Link to="/orders">Orders</Link>
        </nav>
        <input type="text" placeholder="Search products..." className="search-bar" />
      </header>

      <div className="categories">
        {categories.map((item, index) => (
          <Link to={item.path} className="category-card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
