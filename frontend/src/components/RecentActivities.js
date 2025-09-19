import React from 'react';

export default function RecentActivities({ activities = [] }) {
  const colorMap = {
    alert: '#dc3545',
    order: '#28a745',
    user: '#6f42c1',
    product: '#007bff'
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    }}>
      <h2 style={{ marginBottom: '15px', color: '#333', fontSize: 18 }}>Recent Activities</h2>
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {activities.map((activity) => (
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
              backgroundColor: colorMap[activity.type] || '#007bff',
              marginRight: '12px',
              flexShrink: 0
            }} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: '14px', color: '#333' }}>{activity.action}</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{activity.time}</p>
            </div>
          </div>
        ))}
        {activities.length === 0 && (
          <p style={{ color: '#666', fontSize: 14, margin: 0 }}>No recent activity.</p>
        )}
      </div>
    </div>
  );
}
