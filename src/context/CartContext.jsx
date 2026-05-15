import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNotifications } from './NotificationContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addNotification } = useNotifications();

  // Load from LocalStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('rythu_cart');
    const savedWishlist = localStorage.getItem('rythu_wishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('rythu_cart', JSON.stringify(cart));
    localStorage.setItem('rythu_wishlist', JSON.stringify(wishlist));
  }, [cart, wishlist]);

  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Update document title with cart count
  useEffect(() => {
    try {
      if (cartItemCount > 0) {
        document.title = `(${cartItemCount}) Rythu Mitra AI`;
      } else {
        document.title = 'Rythu Mitra AI';
      }
      console.log("Title updated to:", document.title);
    } catch (error) {
      console.error("Error setting title:", error);
    }
  }, [cartItemCount]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    addNotification('added_to_cart', 'success');
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    addNotification('removed_from_cart', 'info');
  };

  const updateQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQ = item.quantity + change;
        return { ...item, quantity: newQ > 0 ? newQ : 1 };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    const exists = wishlist.find(item => item.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
      addNotification('wishlist_removed', 'info');
    } else {
      setWishlist([...wishlist, product]);
      addNotification('wishlist_added', 'success');
    }
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cart, wishlist, addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist,
      cartTotal, cartItemCount, isCartOpen, setIsCartOpen
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
