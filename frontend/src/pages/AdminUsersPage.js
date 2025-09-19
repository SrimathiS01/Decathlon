import React, { useState } from 'react';

export default function AdminUsersPage() {
  // TODO: Replace with real data source / API
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'customer', status: 'active' },
    { id: 2, name: 'Aisha Khan', email: 'aisha@example.com', role: 'customer', status: 'active' },
    { id: 3, name: 'Site Admin', email: 'admin@example.com', role: 'admin', status: 'active' }
  ]);

  const toggleStatus = (id) => {
    setUsers((prev) => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u));
  };

  const promote = (id) => {
    setUsers((prev) => prev.map(u => u.id === id ? { ...u, role: u.role === 'admin' ? 'customer' : 'admin' } : u));
  };

  return (
    <div style={{ maxWidth: 1100, margin: '30px auto', padding: '0 16px' }}>
      <h2 style={{ marginBottom: 16 }}>Admin - Manage Users</h2>

      <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr 120px 220px', padding: '12px 16px', borderBottom: '1px solid #eee', fontWeight: 600 }}>
          <div>ID</div>
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div>Actions</div>
        </div>
        {users.map((u) => (
          <div key={u.id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr 120px 220px', padding: '12px 16px', borderBottom: '1px solid #f3f3f3', alignItems: 'center' }}>
            <div>#{u.id}</div>
            <div>
              <div style={{ fontWeight: 600 }}>{u.name}</div>
              <div style={{ color: '#666', fontSize: 12 }}>{u.status === 'active' ? 'Active' : 'Blocked'}</div>
            </div>
            <div>{u.email}</div>
            <div>
              <span style={{ padding: '4px 10px', borderRadius: 6, background: u.role === 'admin' ? '#ecfdf5' : '#eef2ff', color: u.role === 'admin' ? '#065f46' : '#3730a3' }}>{u.role}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => toggleStatus(u.id)} style={{ padding: '8px 10px', border: '1px solid #e5e7eb', borderRadius: 6, cursor: 'pointer' }}>
                {u.status === 'active' ? 'Block' : 'Unblock'}
              </button>
              <button onClick={() => promote(u.id)} style={{ padding: '8px 10px', border: '1px solid #e5e7eb', borderRadius: 6, cursor: 'pointer' }}>
                {u.role === 'admin' ? 'Demote' : 'Make Admin'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
