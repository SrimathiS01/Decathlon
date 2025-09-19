import React from 'react';

export default function SystemStatus({ status }) {
  const {
    database = 'online',
    server = 'online',
    lastBackup = '-'
  } = status || {};

  const Dot = ({ ok }) => (
    <span style={{
      display: 'inline-block',
      width: 12,
      height: 12,
      borderRadius: '50%',
      backgroundColor: ok ? '#28a745' : '#dc3545',
      marginRight: 10
    }} />
  );

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '15px', color: '#333' }}>System Status</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Dot ok={String(database).toLowerCase() === 'online'} />
          <span style={{ fontSize: 14, color: '#333' }}>Database: {database}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Dot ok={String(server).toLowerCase() === 'online'} />
          <span style={{ fontSize: 14, color: '#333' }}>Server: {server}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Dot ok={true} />
          <span style={{ fontSize: 14, color: '#333' }}>Last Backup: {lastBackup}</span>
        </div>
      </div>
    </div>
  );
}
