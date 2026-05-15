import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem('rythu_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse user from local storage:', error);
      }
    }
    setLoading(false);
  }, []);

  const register = (userData) => {
    const existingUsers = JSON.parse(localStorage.getItem('rythu_users_db') || '[]');
    
    // Check if phone already exists
    const userExists = existingUsers.find(u => u.phone === userData.phone);
    if (userExists) {
      throw new Error("Phone number already registered. Please login.");
    }

    // Add new user
    const newUser = { ...userData, id: Date.now() };
    existingUsers.push(newUser);
    localStorage.setItem('rythu_users_db', JSON.stringify(existingUsers));
    
    // Auto login
    setUser(newUser);
    localStorage.setItem('rythu_user', JSON.stringify(newUser));
  };

  const login = (credentials) => {
    const existingUsers = JSON.parse(localStorage.getItem('rythu_users_db') || '[]');
    
    // Check for user
    const foundUser = existingUsers.find(u => u.phone === credentials.phone && u.password === credentials.password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('rythu_user', JSON.stringify(foundUser));
    } else {
      throw new Error("Invalid phone number or password. Please try again or create an account.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rythu_user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('rythu_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
