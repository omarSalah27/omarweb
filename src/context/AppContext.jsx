import { createContext, useContext, useEffect, useState } from 'react';
import { products as seedProducts } from '../data/products';

const AppContext = createContext(null);
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function AppProvider({ children }) {
  const [products, setProducts] = useState(() => read('classicm_products', seedProducts));
  const [cart, setCart] = useState(() => read('classicm_cart', []));
  const [wishlist, setWishlist] = useState(() => read('classicm_wishlist', []));
  const [orders, setOrders] = useState(() => read('classicm_orders', [
    { id: 'CM-260118', date: '18/11/2026', total: 1250000, status: 'Livrée', payment: 'D17', items: [{ name: 'Seiko Presage Classic', quantity: 1, price: 1250000 }] },
  ]));
  const [user, setUser] = useState(() => read('classicm_user', null));
  const [toast, setToast] = useState('');

  useEffect(() => localStorage.setItem('classicm_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('classicm_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('classicm_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('classicm_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('classicm_user', JSON.stringify(user)), [user]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__classicmToast);
    window.__classicmToast = window.setTimeout(() => setToast(''), 2800);
  };
  const addToCart = (product) => {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id);
      return found ? items.map((item) => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item) : [...items, { ...product, quantity: 1 }];
    });
    notify('Ajouté au panier');
  };
  const updateCart = (id, quantity) => setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item));
  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id));
  const toggleWishlist = (id) => {
    setWishlist((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  };
  const login = (email, password, role = 'client') => {
    const next = { name: role === 'seller' ? 'Nadia Ben Salem' : 'Omar Trabelsi', email, role };
    setUser(next);
    return next;
  };
  const logout = () => setUser(null);
  const placeOrder = (order) => {
    setOrders((items) => [order, ...items]);
    setProducts((items) => items.map((product) => {
      const ordered = order.items.find((item) => item.id === product.id);
      return ordered ? { ...product, stock: Math.max(0, product.stock - ordered.quantity) } : product;
    }));
    setCart([]);
  };

  return (
    <AppContext.Provider value={{ products, setProducts, cart, wishlist, orders, user, toast, notify, addToCart, updateCart, removeFromCart, toggleWishlist, login, logout, placeOrder }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
