import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [adminInfo, setAdminInfo] = useState(null);

  useEffect(() => {
    // Check if admin is logged in
    const adminToken = localStorage.getItem('adminToken');
    const isAdmin = localStorage.getItem('isAdmin');
    
    if (!adminToken || !isAdmin) {
      navigate('/admin/login');
      return;
    }

    // You can decode the token to get admin info
    try {
      const tokenPayload = JSON.parse(atob(adminToken.split('.')[1]));
      setAdminInfo(tokenPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Admin Dashboard</h1>
        <div>
          <span style={{ marginRight: '20px' }}>
            Welcome, {adminInfo?.email || 'Admin'}
          </span>
          <button 
            onClick={handleLogout}
            style={{
              padding: '8px 16px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3>Product Management</h3>
          <p>Manage your product catalog, add new items, and update existing products.</p>
          <Link 
            to="/admin/manage-items" 
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Manage Items
          </Link>
        </div>

        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3>Stock Management</h3>
          <p>View and manage inventory levels, track stock movements.</p>
          <Link 
            to="/admin/stock" 
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Stock View
          </Link>
        </div>

        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3>Order Management</h3>
          <p>View and manage customer orders, update order status.</p>
          <Link 
            to="/admin/orders" 
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#ffc107',
              color: 'black',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Manage Orders
          </Link>
        </div>

        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '8px', 
          padding: '20px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3>User Management</h3>
          <p>View registered users, manage user accounts and permissions.</p>
          <Link 
            to="/admin/users" 
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#6f42c1',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '10px'
            }}
          >
            Manage Users
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
