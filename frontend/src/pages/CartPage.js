const CartPage = () => {
  const { cartItems, clearCart, reduceQuantities } = useContext(CartContext);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = () => {
    reduceQuantities();  // ✅ reduce quantity
    clearCart();
    alert('✅ Order placed successfully!');
  };

  
};
