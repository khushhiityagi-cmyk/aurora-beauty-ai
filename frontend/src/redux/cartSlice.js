import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    updateQuantity: (state, action) => {
  const { productId, qty } = action.payload;

  const item = state.cartItems.find(
    (x) => String(x.productId) === String(productId)
  );

  if (item) {
    if (qty <= 0) {
      state.cartItems = state.cartItems.filter(
        (x) => String(x.productId) !== String(productId)
      );
    } else {
      item.qty = qty;
    }
  }

  localStorage.setItem(
    'cartItems',
    JSON.stringify(state.cartItems)
  );
},

    addToCart: (state, action) => {
  const item = action.payload;
  console.log("Dispatach received:",  item);
  console.log("cart before : ", [...state.cartItems]);

  const existItem = state.cartItems.find(
    (x) => String(x.productId) === String(item.productId)
  );

  if (existItem) {
    existItem.qty += item.qty || 1;
  } else {
    state.cartItems.push({
      ...item,
      qty: item.qty || 1,
    });
  }
  console.log("cart after : ",[...state.cartItems]);

  localStorage.setItem(
    'cartItems',
    JSON.stringify(state.cartItems)
  );
},
removeFromCart: (state, action) => {
  state.cartItems = state.cartItems.filter(
    (x) => String(x.productId) !== String(action.payload)
  );

  localStorage.setItem(
    'cartItems',
    JSON.stringify(state.cartItems)
  );
},
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem('cartItems');
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
