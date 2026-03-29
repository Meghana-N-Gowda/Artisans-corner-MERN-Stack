import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import VendorDashboard from './pages/VendorDashboard';
import Checkout from './pages/Checkout';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  
  return children;
};

// Simple Theme Store
export const ThemeContext = React.createContext();

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="App">
        <Navbar />
        <main style={{ minHeight: '90vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route 
              path="/dashboard/seller" 
              element={
                <ProtectedRoute roles={['vendor', 'admin']}>
                  <VendorDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        
        <footer style={{ 
          padding: '6rem 0', 
          marginTop: '6rem', 
          borderTop: '1.5px solid var(--border)', 
          textAlign: 'center',
          background: 'var(--bg-secondary)'
        }}>
          <div className="container">
            <h2 style={{ color: 'var(--text-main)', marginBottom: '2rem', letterSpacing: '-2px', fontWeight: '900' }}>ARTISAN CORNER</h2>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '3rem', marginBottom: '3rem', color: 'var(--text-muted)' }}>
               {['About Us', 'Artisan Program', 'Shipping', 'Returns', 'Contact'].map(link => (
                 <a key={link} href="#" style={{ fontWeight: '600', textTransform: 'uppercase', fontSize: '0.8rem' }}>{link}</a>
               ))}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              &copy; {new Date().getFullYear()} Artisan's Corner Marketplace. All rights reserved. 
              <br />
              <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Inspired by the bold, built for the unique.</span>
            </p>
          </div>
        </footer>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
