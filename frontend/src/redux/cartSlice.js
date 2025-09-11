import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      // For products with sizes, check both ID and selectedSize
      const existing = state.items.find((it) => 
        String(it.id) === String(product.id) && 
        (it.selectedSize || '') === (product.selectedSize || '')
      );
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },
    removeFromCart(state, action) {
      const { id, selectedSize } = action.payload;
      state.items = state.items.filter(item => 
        !(String(item.id) === String(id) && (item.selectedSize || '') === (selectedSize || ''))
      );
    },
    incrementQty(state, action) {
      const { id, selectedSize } = action.payload;
      const item = state.items.find((it) => 
        String(it.id) === String(id) && 
        (it.selectedSize || '') === (selectedSize || '')
      );
      if (item) item.qty = (item.qty || 1) + 1;
    },
    decrementQty(state, action) {
      const { id, selectedSize } = action.payload;
      const idx = state.items.findIndex((it) => 
        String(it.id) === String(id) && 
        (it.selectedSize || '') === (selectedSize || '')
      );
      if (idx !== -1) {
        const current = state.items[idx];
        const nextQty = (current.qty || 1) - 1;
        if (nextQty <= 0) {
          state.items.splice(idx, 1);
        } else {
          current.qty = nextQty;
        }
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart, incrementQty, decrementQty } = cartSlice.actions;
export default cartSlice.reducer;
