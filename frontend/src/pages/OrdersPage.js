import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { cancelOrder, cancelOrderItem } from '../redux/ordersSlice';

const OrdersPage = () => {
  const orders = useSelector((state) => state.orders.list);
  const dispatch = useDispatch();

  if (orders.length === 0) {
    return <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 16px' }}><h2>Your Orders</h2><p>No orders yet.</p></div>;
  }

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 16px' }}>
      <h2>Your Orders</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {orders.map((order) => (
          <div key={order.id} style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div><strong>Order #{order.id}</strong></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>{new Date(order.placedAt).toLocaleString()}</span>
                <span style={{ padding: '4px 8px', borderRadius: 6, background: order.status === 'cancelled' ? '#fee2e2' : '#e5f6ff', color: order.status === 'cancelled' ? '#b91c1c' : '#075985' }}>
                  {order.status === 'cancelled' ? 'Cancelled' : 'Placed'}
                </span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <h4>Items</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {order.items.map((it) => (
                    <li key={it.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 0', borderBottom: '1px solid #eee' }}>
                      <img src={it.image} alt={it.name} style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 6 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>{it.name}</span>
                          <span>× {it.qty}</span>
                        </div>
                        <div style={{ fontWeight: 700 }}>₹{it.price * it.qty}</div>
                      </div>
                      {order.status !== 'cancelled' && (
                        <button
                          onClick={() => dispatch(cancelOrderItem({ orderId: order.id, itemId: it.id }))}
                          style={{ border: 'none', background: '#fee2e2', color: '#b91c1c', padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}
                        >
                          Cancel item
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Summary</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><span>₹{order.subtotal}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Shipping</span><span>{order.shippingFee === 0 ? 'Free' : `₹${order.shippingFee}`}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Discount</span><span>-₹{order.discount}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, marginTop: 6 }}><span>Total</span><span>₹{order.total}</span></div>
                {order.status !== 'cancelled' && (
                  <button
                    onClick={() => dispatch(cancelOrder(order.id))}
                    style={{ marginTop: 10, border: 'none', background: '#fee2e2', color: '#b91c1c', padding: '8px 12px', borderRadius: 8, cursor: 'pointer' }}
                  >
                    Cancel order
                  </button>
                )}
                <h4 style={{ marginTop: 12 }}>Shipping</h4>
                <div>{order.shipping.name}</div>
                <div>{order.shipping.address}, {order.shipping.city} - {order.shipping.pincode}</div>
                <div>Payment: {order.shipping.payment}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;


