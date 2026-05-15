import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeLanguageProvider } from './context/ThemeLanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { ChatProvider } from './context/ChatContext';
import MainLayout from './components/Layout/MainLayout';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import ChatDrawer from './components/UI/ChatDrawer';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import CropAnalysis from './pages/CropAnalysis';
import Marketplace from './pages/Marketplace';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Weather from './pages/Weather';
import Chatbot from './pages/Chatbot';
import Community from './pages/Community';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import SellerDashboard from './pages/Dashboard/SellerDashboard';
import FarmerDashboard from './pages/Dashboard/FarmerDashboard';

const RootRoute = () => {
  const { user } = useAuth();
  // If not logged in, show the Landing page. If logged in, show the App Home.
  return user ? (
    <MainLayout>
      <Home />
    </MainLayout>
  ) : (
    <Landing />
  );
};

function App() {
  return (
    <ThemeLanguageProvider>
      <AuthProvider>
        <NotificationProvider>
          <CartProvider>
            <OrderProvider>
              <ChatProvider>
                <Router>
                <Routes>
                  {/* Public/Root Route */}
              <Route path="/" element={<RootRoute />} />
              
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes inside Main Layout */}
              <Route path="/crop-analysis" element={
                <ProtectedRoute>
                  <MainLayout>
                    <CropAnalysis />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/marketplace" element={
                <ProtectedRoute>
                  <MainLayout>
                    <Marketplace />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/checkout" element={
                <ProtectedRoute>
                  <MainLayout>
                    <Checkout />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/order-success" element={
                <ProtectedRoute>
                  <MainLayout>
                    <OrderSuccess />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/weather" element={
                <ProtectedRoute>
                  <MainLayout>
                    <Weather />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/chatbot" element={
                <ProtectedRoute>
                  <MainLayout>
                    <Chatbot />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/community" element={
                <ProtectedRoute>
                  <MainLayout>
                    <Community />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <MainLayout>
                    <FarmerDashboard />
                  </MainLayout>
                </ProtectedRoute>
              } />
              <Route path="/seller-dashboard" element={
                <ProtectedRoute>
                  <MainLayout>
                    <SellerDashboard />
                  </MainLayout>
                </ProtectedRoute>
              } />
                  <Route path="/admin-dashboard" element={
                    <ProtectedRoute>
                      <MainLayout>
                        <AdminDashboard />
                      </MainLayout>
                    </ProtectedRoute>
                  } />
                </Routes>
                <ChatDrawer />
              </Router>
              </ChatProvider>
            </OrderProvider>
          </CartProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeLanguageProvider>
  );
}

export default App;
