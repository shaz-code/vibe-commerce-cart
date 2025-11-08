import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/cart');
      setCart(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, qty = 1) => {
    try {
      const res = await axios.post('http://localhost:5000/api/cart', { productId, qty });
      setCart(res.data);
    } catch (err) {
      alert('Failed to add item');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/cart/${itemId}`);
      setCart(res.data);
    } catch (err) {
      alert('Failed to remove');
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, fetchCart, loading }}>
      {children}
    </CartContext.Provider>
  );
};