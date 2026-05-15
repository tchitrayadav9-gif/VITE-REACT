import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CreditCard, CheckCircle2, ChevronRight, Lock, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrder } from '../context/OrderContext';
import { useTranslation } from '../context/ThemeLanguageContext';
import '../styles/Checkout.css';

const MOCK_ADDRESSES = [
  { id: 1, name: 'Home', address: '123 Farmer St, Green Village, Andhra Pradesh - 520001', phone: '+91 9876543210' },
  { id: 2, name: 'Farm', address: 'Plot 45, Agri Sector, Guntur District, Andhra Pradesh - 522002', phone: '+91 8765432109' }
];

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal } = useCart();
  const { placeOrder } = useOrder();
  const { t } = useTranslation();
  
  const [step, setStep] = useState(1);
  const [addresses, setAddresses] = useState(MOCK_ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState(MOCK_ADDRESSES[0]);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddressText, setNewAddressText] = useState("");

  const handleAddLiveLocation = () => {
    // Simulate fetching GPS
    const liveAddr = {
      id: Date.now(),
      name: 'Current Live Location',
      address: 'Current GPS Coordinates: 16.5062° N, 80.6480° E (Vijayawada)',
      phone: '+91 9999999999'
    };
    setAddresses([...addresses, liveAddr]);
    setSelectedAddress(liveAddr);
  };

  const handleAddNewAddress = () => {
    if(!newAddressText.trim()) return;
    const newAddr = {
      id: Date.now(),
      name: 'Other Address',
      address: newAddressText,
      phone: '+91 9999999999'
    };
    setAddresses([...addresses, newAddr]);
    setSelectedAddress(newAddr);
    setShowNewAddress(false);
    setNewAddressText("");
  };

  // If cart is empty, redirect back
  if (cart.length === 0 && !isProcessing) {
    navigate('/marketplace');
    return null;
  }

  const handlePayment = () => {
    setIsProcessing(true);
    // Fake payment processing animation
    setTimeout(() => {
      setIsProcessing(false);
      const orderId = placeOrder({
        items: cart,
        total: cartTotal,
        address: selectedAddress,
        paymentMethod
      });
      navigate(`/order-success?id=${orderId}`);
    }, 3000);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Steps Content */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Step 1: Address */}
          <div className={`checkout-step bg-white dark:bg-[#121c17] rounded-3xl p-6 md:p-8 border ${step === 1 ? 'border-green-500' : 'border-gray-200 dark:border-[#1d2b24]'}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === 1 ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700'}`}>1</div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Delivery Address</h2>
              {step > 1 && <button onClick={() => setStep(1)} className="ml-auto text-sm font-bold text-green-600">Change</button>}
            </div>

            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {addresses.map(addr => (
                  <label key={addr.id} className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${selectedAddress.id === addr.id ? 'border-green-500 bg-green-50 dark:bg-green-900/10' : 'border-gray-200 dark:border-[#1d2b24] hover:border-green-300'}`}>
                    <input 
                      type="radio" 
                      name="address" 
                      checked={selectedAddress.id === addr.id}
                      onChange={() => setSelectedAddress(addr)}
                      className="mt-1 w-4 h-4 text-green-600 focus:ring-green-500"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900 dark:text-white">{addr.name}</span>
                        {addr.id === 1 && <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300 font-medium">Default</span>}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{addr.address}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{addr.phone}</p>
                    </div>
                  </label>
                ))}

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100 dark:border-[#1d2b24]">
                  <button 
                    onClick={handleAddLiveLocation} 
                    className="flex-1 border border-green-600 text-green-600 dark:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/10 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <MapPin className="h-4 w-4" /> {t('checkout_live_loc')}
                  </button>
                  <button 
                    onClick={() => setShowNewAddress(!showNewAddress)} 
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-[#1d2b24] dark:hover:bg-[#2a3f35] text-gray-900 dark:text-white font-bold py-3 rounded-xl transition-colors"
                  >
                    {t('checkout_add_new')}
                  </button>
                </div>

                {showNewAddress && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-2">
                    <textarea 
                      value={newAddressText}
                      onChange={(e) => setNewAddressText(e.target.value)}
                      placeholder="Enter complete address details..."
                      className="w-full bg-white dark:bg-[#09100d] border border-gray-200 dark:border-[#1d2b24] text-gray-900 dark:text-white rounded-xl p-3 focus:outline-none focus:border-green-500 mb-2 min-h-[100px]"
                    />
                    <button onClick={handleAddNewAddress} className="w-full bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-700">Save Address</button>
                  </motion.div>
                )}

                <button onClick={() => setStep(2)} className="mt-6 w-full md:w-auto bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors">
                  Deliver Here
                </button>
              </motion.div>
            )}
            {step > 1 && (
              <div className="pl-12">
                <p className="font-bold text-gray-900 dark:text-white">{selectedAddress.name}</p>
                <p className="text-sm text-gray-500">{selectedAddress.address}</p>
              </div>
            )}
          </div>

          {/* Step 2: Payment */}
          <div className={`checkout-step bg-white dark:bg-[#121c17] rounded-3xl p-6 md:p-8 border ${step === 2 ? 'border-green-500' : 'border-gray-200 dark:border-[#1d2b24]'}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === 2 ? 'bg-green-600 text-white' : 'bg-gray-100 dark:bg-[#1d2b24] text-gray-500'}`}>2</div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payment Method</h2>
            </div>

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['UPI', 'Credit/Debit Card', 'Net Banking', 'Cash on Delivery'].map(method => (
                    <label key={method} className={`payment-method-card flex items-center gap-3 p-4 rounded-2xl border cursor-pointer ${paymentMethod === method ? 'selected' : 'border-gray-200 dark:border-[#1d2b24]'}`}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                      />
                      <span className="font-bold text-gray-900 dark:text-white">{method}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod && (
                  <button onClick={handlePayment} className="mt-8 w-full bg-green-600 text-white px-8 py-4 rounded-xl font-extrabold hover:bg-green-700 transition-colors shadow-xl shadow-green-600/20 flex items-center justify-center gap-2">
                    <Lock className="h-4 w-4" /> Pay ₹{cartTotal} Securely
                  </button>
                )}
              </motion.div>
            )}
          </div>

        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-[#121c17] rounded-3xl p-6 border border-gray-200 dark:border-[#1d2b24] sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto custom-scrollbar pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-gray-900 dark:text-white line-clamp-2">{item.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    <p className="font-bold text-gray-900 dark:text-white mt-1">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 dark:border-[#1d2b24] pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Items Total</span>
                <span className="font-bold text-gray-900 dark:text-white">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Delivery Fee</span>
                <span className="font-bold text-green-600">FREE</span>
              </div>
              <div className="flex justify-between text-lg pt-2 border-t border-gray-100 dark:border-[#1d2b24]">
                <span className="font-extrabold text-gray-900 dark:text-white">Total Amount</span>
                <span className="font-black text-gray-900 dark:text-white">₹{cartTotal}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Fake Payment Processing Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              className="bg-white dark:bg-[#121c17] rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl border border-gray-200 dark:border-[#1d2b24]"
            >
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="w-16 h-16 border-4 border-green-100 border-t-green-600 rounded-full mx-auto mb-6" />
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-2">Processing Payment</h3>
              <p className="text-gray-500 text-sm">Please do not close this window or press back.</p>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-green-600 font-bold bg-green-50 dark:bg-green-900/10 py-2 rounded-xl">
                <Lock className="h-4 w-4" />
                Secure Checkout
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
