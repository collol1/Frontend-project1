import React, { createContext, useState, useContext } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addItem = (item) => {
    setCart(prev => {
      const found = prev.find(i => i.ma_sp === item.ma_sp);
      if (found) return prev.map(i => i.ma_sp === item.ma_sp ? { ...i, so_luong: item.so_luong } : i);
      return [...prev, item];
    });
  };

  const removeItem = (ma_sp) => {
    setCart(prev => prev.filter(i => i.ma_sp !== ma_sp));
  };

  const clear = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clear, setCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export default CartContext;