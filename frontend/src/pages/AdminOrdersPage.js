import React from 'react';

export default function AdminOrdersPage() {
  // TODO: Replace with real data source / API
  const mockOrders = [
    { id: 1234, customer: 'John Doe', total: 2499, status: 'Pending', placedAt: '2025-09-17 10:15' },
    { id: 1233, customer: 'Aisha Khan', total: 5199, status: 'Processing', placedAt: '2025-09-17 09:40' },
    { id: 1230, customer: 'Vikram Patel', total: 3499, status: 'Shipped', placedAt: '2025-09-16 16:10' }
  ];

  return (
    <div style={{ maxWidth: 1100, margin: '30px auto', padding: '0 16px' }}>
      <h2 style={{ marginBottom: 16 }}>Admin - Manage Orders</h2>

      <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 140px 140px 160px', padding: '12px 16px', borderBottom: '1px solid #eee', fontWeight: 600 }}>
          <div>Order #</div>
          <div>Customer</div>
          <div>Total</div>
          <div>Status</div>
          <div>Actions</div>
        </div>
        {mockOrders.map((o) => (
          <div key={o.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 140px 140px 160px', padding: '12px 16px', borderBottom: '1px solid #f3f3f3', alignItems: 'center' }}>
            <div>#{o.id}</div>
            <div>
              <div style={{ fontWeight: 600 }}>{o.customer}</div>
              <div style={{ color: '#666', fontSize: 12 }}>Placed: {o.placedAt}</div>
            </div>
            <div style={{ fontWeight: 700 }}>₹{o.total.toLocaleString()}</div>
            <div>
              <span style={{ padding: '4px 10px', borderRadius: 6, background: '#e5f4ff', color: '#075985' }}>{o.status}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ padding: '8px 10px', border: '1px solid #e5e7eb', borderRadius: 6, cursor: 'pointer' }}>View</button>
              <button style={{ padding: '8px 10px', border: '1px solid #e5e7eb', borderRadius: 6, cursor: 'pointer' }}>Update</button>
              <button style={{ padding: '8px 10px', background: '#fee2e2', color: '#b91c1c', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
