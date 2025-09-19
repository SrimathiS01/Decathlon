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
import CartPage from './pages/CartPage';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import SearchResults from './pages/SearchResults';
import OrderSuccess from './pages/OrderSuccess';
import OrdersPage from './pages/OrdersPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import HelpPage from './pages/HelpPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ProductDetailPage from './pages/ProductDetailPage';
import ManageItems from './pages/ManageItems';
import StockView from './pages/StockView';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminUsersPage from './pages/AdminUsersPage';

function App() {
  return (
    <>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/products/:category" element={<ProductsPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/order" element={<OrderForm />} /> {/* ✅ New Route */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        {/* Admin management routes for dashboard navigation */}
        <Route path="/admin/manage-items" element={<ManageItems />} />
        <Route path="/admin/stock" element={<StockView />} />
        <Route path="/admin/orders" element={<AdminOrdersPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
      </Routes>
      <SiteFooter />
    </>
  );
}

export default App;
