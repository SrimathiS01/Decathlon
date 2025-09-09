import { createSlice } from '@reduxjs/toolkit';

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { list: [] },
  reducers: {
    addOrder(state, action) {
      state.list.push(action.payload);
    },
    clearOrders(state) {
      state.list = [];
    },
    cancelOrder(state, action) {
      const id = action.payload;
      const order = state.list.find((o) => String(o.id) === String(id));
      if (order && order.status !== 'cancelled') {
        order.status = 'cancelled';
      }
    },
    cancelOrderItem(state, action) {
      const { orderId, itemId } = action.payload;
      const order = state.list.find((o) => String(o.id) === String(orderId));
      if (!order || order.status === 'cancelled') return;
      order.items = order.items.filter((it) => String(it.id) !== String(itemId));
      // Recalculate totals
      const subtotal = order.items.reduce((sum, it) => sum + (it.price || 0) * (it.qty || 1), 0);
      order.subtotal = subtotal;
      order.total = Math.max(subtotal + (order.shippingFee || 0) - (order.discount || 0), 0);
      if (order.items.length === 0) {
        order.status = 'cancelled';
      }
    }
  }
});

export const { addOrder, clearOrders, cancelOrder, cancelOrderItem } = ordersSlice.actions;
export default ordersSlice.reducer;


