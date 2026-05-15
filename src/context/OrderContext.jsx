import React, { createContext, useState, useContext } from 'react';
import { useNotifications } from './NotificationContext';
import { useCart } from './CartContext';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const { addNotification } = useNotifications();
  const { clearCart } = useCart();

  const placeOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      status: 'Ordered', // Ordered -> Packed -> Shipped -> Out for Delivery -> Delivered
      timeline: [
        { status: 'Ordered', time: new Date().toISOString(), completed: true },
        { status: 'Packed', time: null, completed: false },
        { status: 'Shipped', time: null, completed: false },
        { status: 'Out for Delivery', time: null, completed: false },
        { status: 'Delivered', time: null, completed: false }
      ]
    };
    
    setOrders([newOrder, ...orders]);
    setCurrentOrder(newOrder);
    clearCart();
    addNotification('order_success', 'success');
    return newOrder.id;
  };

  const getOrderById = (id) => orders.find(o => o.id === id);

  return (
    <OrderContext.Provider value={{ orders, currentOrder, placeOrder, getOrderById }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);
