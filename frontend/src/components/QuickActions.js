import React from 'react';

export default function QuickActions({
  onAddProduct,
  onExportOrders,
  onSyncInventory,
  onGenerateAnalytics
}) {
  const ActionButton = ({ children, onClick }) => (
    <button
      onClick={onClick}
      style={{
        padding: '12px 16px',
        backgroundColor: '#f8f9fa',
        border: '1px solid #e0e0e0',
        borderRadius: '6px',
        cursor: 'pointer',
        textAlign: 'left',
        fontSize: '14px',
        color: '#333'
      }}
    >
      {children}
    </button>
  );

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '15px', color: '#333' }}>Quick Actions</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ActionButton onClick={onAddProduct}>📝 Add New Product</ActionButton>
        <ActionButton onClick={onExportOrders}>📋 Export Orders Report</ActionButton>
        <ActionButton onClick={onSyncInventory}>🔄 Sync Inventory</ActionButton>
        <ActionButton onClick={onGenerateAnalytics}>📊 Generate Analytics</ActionButton>
      </div>
    </div>
  );
}
