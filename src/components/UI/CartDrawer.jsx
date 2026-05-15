import React from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, Heart, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const CartDrawer = () => {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal, toggleWishlist, wishlist } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-[#0b1410] shadow-2xl z-[70] flex flex-col border-l border-gray-200 dark:border-[#1d2b24]"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-200 dark:border-[#1d2b24] flex items-center justify-between bg-white dark:bg-[#121c17]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">Your Cart</h2>
                <span className="bg-gray-100 dark:bg-[#1d2b24] text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-md text-xs font-bold">
                  {cart.length} items
                </span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-[#1d2b24] rounded-full text-gray-500 transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar bg-gray-50 dark:bg-[#0b1410]">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-[#121c17] rounded-full flex items-center justify-center">
                    <ShoppingBag className="h-10 w-10 text-gray-300 dark:text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Your cart is empty</h3>
                    <p className="text-sm text-gray-500 mt-1">Looks like you haven't added anything yet.</p>
                  </div>
                  <button onClick={() => {setIsCartOpen(false); navigate('/marketplace')}} className="mt-4 bg-green-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-green-700">
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} key={item.id} className="bg-white dark:bg-[#121c17] p-3 rounded-2xl border border-gray-200 dark:border-[#1d2b24] shadow-sm flex gap-4">
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-100 dark:border-[#1d2b24]">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-2">{item.name}</h4>
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 p-1 bg-gray-50 dark:bg-[#1d2b24] rounded-full">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{item.sellerName}</p>
                      
                      <div className="mt-auto flex items-center justify-between">
                        <div className="font-black text-lg text-gray-900 dark:text-white">₹{item.price * item.quantity}</div>
                        <div className="flex items-center gap-2 bg-gray-50 dark:bg-[#0b1410] border border-gray-200 dark:border-[#1d2b24] rounded-lg p-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white dark:hover:bg-[#121c17] rounded shadow-sm text-gray-600 dark:text-gray-300">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white dark:hover:bg-[#121c17] rounded shadow-sm text-gray-600 dark:text-gray-300">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-5 bg-white dark:bg-[#121c17] border-t border-gray-200 dark:border-[#1d2b24]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-bold text-gray-900 dark:text-white">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Delivery</span>
                    <span className="font-bold text-green-600">Free</span>
                  </div>
                  <div className="pt-3 border-t border-gray-100 dark:border-[#1d2b24] flex justify-between">
                    <span className="font-bold text-gray-900 dark:text-white text-lg">Total</span>
                    <span className="font-black text-2xl text-gray-900 dark:text-white">₹{cartTotal}</span>
                  </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-green-600/20 active:scale-[0.98] transition-all"
                >
                  Proceed to Checkout <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
