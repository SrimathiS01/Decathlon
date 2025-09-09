// import React from 'react';
// import { Link } from 'react-router-dom';
// import './HomePage.css';
// import { allProducts } from '../data/products';

// const HomePage = () => {
//   return (
//     <div className="homepage">
//       <section className="homepage-hero">
//         <div className="hero-content">
//           <h1>Sports World</h1>
//           <p>Your one-stop shop for sportswear, shoes and gear</p>
//           <div className="hero-actions">
//             <Link className="hero-btn" to="/products/sports-dress">Shop Sports Dress</Link>
//             <Link className="hero-btn alt" to="/products/shoes">Shop Shoes</Link>
//           </div>
//         </div>
//       </section>

//       <div className="categories">
//         {Array.from(
//           allProducts.reduce((map, p) => {
//             if (!map.has(p.category)) map.set(p.category, p);
//             return map;
//           }, new Map())
//         ).map(([category, sample]) => (
//           <Link to={`/products/${category}`} className="category-card" key={category}>
//             <img src={sample.image} alt={category} />
//             <h3>{category.replace('-', ' ').toUpperCase()}</h3>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default HomePage;
import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import { allProducts } from '../data/products';

// Fixed category images
const categoryImages = {
  "sports-dress": "https://www.pngall.com/wp-content/uploads/2016/09/Sports-Wear-Transparent.png",
  "shoes": "https://tse2.mm.bing.net/th/id/OIP.tAZtpLwas9yqBLsTpL9-5QHaEK?pid=Api&P=0&h=180",
  "water-bottle": "https://m.media-amazon.com/images/I/4121l07JxoL._UF1000,1000_QL80_.jpg",
  "ball": "https://media.istockphoto.com/photos/balls-picture-id497813916?k=6&m=497813916&s=170667a&w=0&h=PkfoLhLE5BWnEJki6ulXGY7NrlDpz0711vGw9T-o8zo=",
  "bat": "https://tse1.mm.bing.net/th/id/OIP.1Cq3IDsfWOyYw0gFE9PJ2AHaEK?pid=Api&P=0&h=180",
  "bag": "https://tse1.mm.bing.net/th/id/OIP.1FutOEa_DGT6Ooo0yaV3zwHaFe?pid=Api&P=0&h=180",

  // 🔥 New categories
  "gloves": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRITsgtcmxG867Ab7ZSnyza1NHhvvSXe-j5bw&s",
  "socks": "https://images-cdn.ubuy.co.in/65431687de1afc3c09616ec3-puma-men-39-s-no-show-sport-socks.jpg",
  "helmet": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa1a0ty5xbN1h4eCCjZWZckxlA2DHK_BByHg&s",
  "racquet": "https://static.ffx.io/images/$zoom_1,$multiply_0.4023,$ratio_1.777778,$width_1909,$x_56,$y_220/t_crop_custom/q_86,f_auto/c658d47bd3f8602678f81d7b98f2ffab27c45d14",
  "tshirt": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE-gRFfwvA7RWg9I26HmPxopcNNSlI22vLGA&s",
  "shorts": "https://m.media-amazon.com/images/I/51kFaACHdKL.jpg",
};

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="homepage-hero">
        <div className="hero-content">
          <h1>Sports World</h1>
          <p>Your one-stop shop for sportswear, shoes and gear</p>
          <div className="hero-actions">
            <Link className="hero-btn" to="/products/sports-dress">Shop Sports Dress</Link>
            <Link className="hero-btn alt" to="/products/shoes">Shop Shoes</Link>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <div className="categories">
        {Array.from(
          allProducts.reduce((map, p) => {
            if (!map.has(p.category)) map.set(p.category, p);
            return map;
          }, new Map())
        ).map(([category]) => (
          <Link to={`/products/${category}`} className="category-card" key={category}>
            <img 
              src={categoryImages[category] || "https://via.placeholder.com/200"} 
              alt={category} 
            />
            <h3>{category.replace('-', ' ').toUpperCase()}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
