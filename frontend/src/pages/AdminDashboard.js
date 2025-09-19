import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [adminInfo, setAdminInfo] = useState(null);
  const [dashboardStats, setDashboardStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    lowStockItems: 0,
    pendingOrders: 0,
    totalRevenue: 0
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [systemStatus, setSystemStatus] = useState({
    database: 'online',
    server: 'online',
    lastBackup: new Date().toLocaleDateString()
  });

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

    // Fetch dashboard statistics
    fetchDashboardStats();
    fetchRecentActivities();
  }, [navigate]);

  const fetchDashboardStats = async () => {
    try {
      // Simulate API calls - replace with actual API endpoints
      setDashboardStats({
        totalProducts: 156,
        totalOrders: 342,
        totalUsers: 89,
        lowStockItems: 12,
        pendingOrders: 23,
        totalRevenue: 45670.50
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const fetchRecentActivities = () => {
    // Simulate recent activities
    setRecentActivities([
      { id: 1, action: 'New order #1234 received', time: '2 minutes ago', type: 'order' },
      { id: 2, action: 'Product "Running Shoes" updated', time: '15 minutes ago', type: 'product' },
      { id: 3, action: 'User john@example.com registered', time: '1 hour ago', type: 'user' },
      { id: 4, action: 'Low stock alert: Tennis Racket', time: '2 hours ago', type: 'alert' },
      { id: 5, action: 'Order #1230 shipped', time: '3 hours ago', type: 'order' }
    ]);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div>
          <h1 style={{ margin: 0, color: '#333' }}>Admin Dashboard</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>
            Welcome back, {adminInfo?.email || 'Admin'} | Last login: {new Date().toLocaleDateString()}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ 
            padding: '8px 12px', 
            backgroundColor: '#e8f5e8', 
            borderRadius: '20px',
            fontSize: '14px',
            color: '#2d5a2d'
          }}>
            System Status: Online
          </div>
          <button 
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px', 
        marginBottom: '30px' 
      }}>
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #007bff'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#007bff', fontSize: '14px', textTransform: 'uppercase' }}>Total Products</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{dashboardStats.totalProducts}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>Active in catalog</p>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #28a745'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#28a745', fontSize: '14px', textTransform: 'uppercase' }}>Total Orders</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{dashboardStats.totalOrders}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>All time orders</p>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #ffc107'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#ffc107', fontSize: '14px', textTransform: 'uppercase' }}>Pending Orders</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{dashboardStats.pendingOrders}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>Require attention</p>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #dc3545'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#dc3545', fontSize: '14px', textTransform: 'uppercase' }}>Low Stock</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{dashboardStats.lowStockItems}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>Items need restock</p>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #6f42c1'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#6f42c1', fontSize: '14px', textTransform: 'uppercase' }}>Total Users</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{dashboardStats.totalUsers}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>Registered customers</p>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #17a2b8'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#17a2b8', fontSize: '14px', textTransform: 'uppercase' }}>Total Revenue</h3>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>₹{dashboardStats.totalRevenue.toLocaleString()}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>This month</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginBottom: '30px' }}>
        
        {/* Management Cards */}
        <div>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Management Tools</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            
            <div style={{ 
              backgroundColor: 'white',
              border: '1px solid #e0e0e0', 
              borderRadius: '8px', 
              padding: '25px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: '#007bff', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px'
                }}>
                  <span style={{ color: 'white', fontSize: '18px' }}>📦</span>
                </div>
                <h3 style={{ margin: 0, color: '#333' }}>Product Management</h3>
              </div>
              <p style={{ color: '#666', marginBottom: '20px', lineHeight: '1.5' }}>
                Manage your product catalog, add new items, and update existing products.
              </p>
              <Link 
                to="/admin/manage-items" 
                style={{
                  display: 'inline-block',
                  padding: '12px 24px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s ease'
                }}
              >
                Manage Items →
              </Link>
            </div>

            <div style={{ 
              backgroundColor: 'white',
              border: '1px solid #e0e0e0', 
              borderRadius: '8px', 
              padding: '25px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: '#28a745', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px'
                }}>
                  <span style={{ color: 'white', fontSize: '18px' }}>📊</span>
                </div>
                <h3 style={{ margin: 0, color: '#333' }}>Stock Management</h3>
              </div>
              <p style={{ color: '#666', marginBottom: '20px', lineHeight: '1.5' }}>
                View and manage inventory levels, track stock movements and alerts.
              </p>
              <Link 
                to="/admin/stock" 
                style={{
                  display: 'inline-block',
                  padding: '12px 24px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s ease'
                }}
              >
                Stock View →
              </Link>
            </div>

            <div style={{ 
              backgroundColor: 'white',
              border: '1px solid #e0e0e0', 
              borderRadius: '8px', 
              padding: '25px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: '#ffc107', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px'
                }}>
                  <span style={{ color: 'white', fontSize: '18px' }}>🛒</span>
                </div>
                <h3 style={{ margin: 0, color: '#333' }}>Order Management</h3>
              </div>
              <p style={{ color: '#666', marginBottom: '20px', lineHeight: '1.5' }}>
                View and manage customer orders, update order status and tracking.
              </p>
              <Link 
                to="/admin/orders" 
                style={{
                  display: 'inline-block',
                  padding: '12px 24px',
                  backgroundColor: '#ffc107',
                  color: 'black',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s ease'
                }}
              >
                Manage Orders →
              </Link>
            </div>

            <div style={{ 
              backgroundColor: 'white',
              border: '1px solid #e0e0e0', 
              borderRadius: '8px', 
              padding: '25px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: '#6f42c1', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px'
                }}>
                  <span style={{ color: 'white', fontSize: '18px' }}>👥</span>
                </div>
                <h3 style={{ margin: 0, color: '#333' }}>User Management</h3>
              </div>
              <p style={{ color: '#666', marginBottom: '20px', lineHeight: '1.5' }}>
                View registered users, manage user accounts and permissions.
              </p>
              <Link 
                to="/admin/users" 
                style={{
                  display: 'inline-block',
                  padding: '12px 24px',
                  backgroundColor: '#6f42c1',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s ease'
                }}
              >
                Manage Users →
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Activities & Quick Actions */}
        <div>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Recent Activities</h2>
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            padding: '20px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            marginBottom: '20px'
          }}>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {recentActivities.map((activity) => (
                <div key={activity.id} style={{ 
                  padding: '12px 0', 
                  borderBottom: '1px solid #f0f0f0',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <div style={{ 
                    width: '8px', 
                    height: '8px', 
                    borderRadius: '50%',
                    backgroundColor: activity.type === 'alert' ? '#dc3545' : 
                                   activity.type === 'order' ? '#28a745' : 
                                   activity.type === 'user' ? '#6f42c1' : '#007bff',
                    marginRight: '12px',
                    flexShrink: 0
                  }}></div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: '14px', color: '#333' }}>{activity.action}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            padding: '20px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '15px', color: '#333' }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button style={{
                padding: '12px 16px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '14px',
                color: '#333'
              }}>
                📝 Add New Product
              </button>
              <button style={{
                padding: '12px 16px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '14px',
                color: '#333'
              }}>
                📋 Export Orders Report
              </button>
              <button style={{
                padding: '12px 16px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '14px',
                color: '#333'
              }}>
                🔄 Sync Inventory
              </button>
              <button style={{
                padding: '12px 16px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '14px',
                color: '#333'
              }}>
                📊 Generate Analytics
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* System Status Footer */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px', 
        padding: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>System Status</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%',
              backgroundColor: '#28a745',
              marginRight: '10px'
            }}></div>
            <span style={{ fontSize: '14px', color: '#333' }}>Database: Online</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%',
              backgroundColor: '#28a745',
              marginRight: '10px'
            }}></div>
            <span style={{ fontSize: '14px', color: '#333' }}>Server: Online</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%',
              backgroundColor: '#28a745',
              marginRight: '10px'
            }}></div>
            <span style={{ fontSize: '14px', color: '#333' }}>Last Backup: {systemStatus.lastBackup}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
