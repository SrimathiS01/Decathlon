// import { Routes, Route } from 'react-router-dom';
// import SignupPage from './pages/SignupPage';
// import LoginPage from './pages/LoginPage';
// import HomePage from './pages/HomePage';
// import ProductsPage from './pages/ProductsPage';

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<SignupPage />} />
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/home" element={<HomePage />} />
//       <Route path="/products/:category" element={<ProductsPage />} />
//     </Routes>
//   );
// }

// export default App;
import { Routes, Route } from 'react-router-dom';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import OrderForm from './pages/OrderForm'; // ✅ Import OrderForm

function App() {
  return (
    <Routes>
      <Route path="/" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/products/:category" element={<ProductsPage />} />
      <Route path="/order" element={<OrderForm />} /> {/* ✅ New Route */}
    </Routes>
  );
}

export default App;
