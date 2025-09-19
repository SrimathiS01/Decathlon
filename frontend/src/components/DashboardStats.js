import React from 'react';

function StatCard({ title, value, subtitle, color }) {
  return (
    <div style={{
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      borderLeft: `4px solid ${color}`
    }}>
      <h3 style={{ margin: '0 0 10px 0', color, fontSize: '14px', textTransform: 'uppercase' }}>{title}</h3>
      <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{value}</p>
      {subtitle && <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>{subtitle}</p>}
    </div>
  );
}

export default function DashboardStats({ stats }) {
  const {
    totalProducts = 0,
    totalOrders = 0,
    totalUsers = 0,
    lowStockItems = 0,
    pendingOrders = 0,
    totalRevenue = 0
  } = stats || {};

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    }}>
      <StatCard title="Total Products" value={totalProducts} subtitle="Active in catalog" color="#007bff" />
      <StatCard title="Total Orders" value={totalOrders} subtitle="All time orders" color="#28a745" />
      <StatCard title="Pending Orders" value={pendingOrders} subtitle="Require attention" color="#ffc107" />
      <StatCard title="Low Stock" value={lowStockItems} subtitle="Items need restock" color="#dc3545" />
      <StatCard title="Total Users" value={totalUsers} subtitle="Registered customers" color="#6f42c1" />
      <StatCard title="Total Revenue" value={`₹${Number(totalRevenue).toLocaleString()}`} subtitle="This month" color="#17a2b8" />
    </div>
  );
}
