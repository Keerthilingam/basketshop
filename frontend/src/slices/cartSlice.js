import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
  shippingAddress: localStorage.getItem('shippingAddress')
    ? JSON.parse(localStorage.getItem('shippingAddress'))
    : null,
  paymentMethod: localStorage.getItem('paymentMethod') || 'cod',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find((x) => x._id === item._id);

      if (existItem) {
        existItem.cartQuantity += item.cartQuantity || 1;
      } else {
        state.cartItems.push({
          ...item,
          cartQuantity: item.cartQuantity || 1,
        });
      }

      localStorage.setItem('cart', JSON.stringify(state.cartItems));
    },

    // Remove item from cart
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.cartItems));
    },

    // Update quantity
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find((x) => x._id === id);

      if (item) {
        if (quantity <= 0) {
          state.cartItems = state.cartItems.filter((x) => x._id !== id);
        } else if (quantity > item.stock) {
          item.cartQuantity = item.stock;
        } else {
          item.cartQuantity = quantity;
        }
      }

      localStorage.setItem('cart', JSON.stringify(state.cartItems));
    },

    // Clear cart
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem('cart');
    },

    // Set shipping address
    setShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
    },

    // Set payment method
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      localStorage.setItem('paymentMethod', action.payload);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  setShippingAddress,
  setPaymentMethod,
} = cartSlice.actions;

export default cartSlice.reducer;