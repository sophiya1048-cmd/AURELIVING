import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });

  const fetchCart = async () => {
    if (!user) return setCart({ items: [] });
    const res = await api.get('/cart');
    setCart(res.data);
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (productId, quantity = 1, selectedColor = '') => {
    const res = await api.post('/cart', { productId, quantity, selectedColor });
    setCart(res.data);
  };

  const updateQty = async (itemId, quantity) => {
    const res = await api.put(`/cart/${itemId}`, { quantity });
    setCart(res.data);
  };

  const removeItem = async (itemId) => {
    const res = await api.delete(`/cart/${itemId}`);
    setCart(res.data);
  };

  return (
    <CartContext.Provider value={{ cart, fetchCart, addToCart, updateQty, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
