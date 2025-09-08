// // src/context/CartContext.js
// import React, { createContext, useState } from 'react';

// const CartContext = createContext();

// const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);
//   const [productQuantities, setProductQuantities] = useState({});

//   const addToCart = (product) => {
//     // Check stock availability
//     const currentQuantity = productQuantities[product.id] || product.quantity;
//     if (currentQuantity <= 0) {
//       alert('Out of stock');
//       return;
//     }

//     setCartItems((prevItems) => [...prevItems, product]);
//     setProductQuantities((prev) => ({
//       ...prev,
//       [product.id]: currentQuantity - 1
//     }));
//   };

//   const clearCart = () => {
//     setCartItems([]);
//   };

//   const reduceQuantities = () => {
//     cartItems.forEach((item) => {
//       setProductQuantities((prev) => ({
//         ...prev,
//         [item.id]: (prev[item.id] || item.quantity) - 1
//       }));
//     });
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         clearCart,
//         reduceQuantities,
//         productQuantities
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export { CartContext, CartProvider };
