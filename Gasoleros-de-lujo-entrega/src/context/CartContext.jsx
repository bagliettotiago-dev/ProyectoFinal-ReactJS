import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const CartContext = createContext(null);
const STORAGE_KEY = "gasoleros-de-lujo-cart";

function readSavedCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter(item => item && item.id && Number(item.quantity) > 0) : [];
  } catch { return []; }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readSavedCart);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
    catch (error) { console.warn("No se pudo guardar el carrito.", error); }
  }, [cart]);

  function addToCart(product, quantity = 1) {
    const amount = Math.max(1, Number(quantity) || 1);
    setCart(current => {
      const existing = current.find(item => item.id === product.id);
      return existing
        ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + amount } : item)
        : [...current, { ...product, quantity: amount }];
    });
  }
  const removeItem = id => setCart(current => current.filter(item => item.id !== id));
  function updateQuantity(id, quantity) {
    const amount = Number(quantity);
    if (!Number.isFinite(amount) || amount < 1) return removeItem(id);
    setCart(current => current.map(item => item.id === id ? { ...item, quantity: amount } : item));
  }
  const clearCart = () => setCart([]);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.precio * item.quantity, 0);
  const value = useMemo(() => ({ cart, addToCart, removeItem, updateQuantity, clearCart, totalItems, totalPrice }), [cart, totalItems, totalPrice]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe utilizarse dentro de CartProvider.");
  return context;
}
