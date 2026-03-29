import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, LogOut, Store, Search, Heart, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ThemeContext } from '../App';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkStyle = {
    fontWeight: '700',
    fontSize: '0.9rem',
    color: 'var(--text-main)',
    padding: '0 0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '-0.2px',
    transition: 'color 0.2s ease'
  };

  return (
    <nav className={`nav-wrapper ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        {/* Logo */}
        <Link to="/" style={{ fontSize: '1.7rem', fontWeight: '900', letterSpacing: '-2px', color: 'var(--text-main)' }}>
          ARTISAN<span style={{ fontWeight: '400', opacity: 0.8 }}>CORNER</span>
        </Link>

        {/* Center Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/shop" style={navLinkStyle}>Featured</Link>
          <Link to="/shop?category=Art" style={navLinkStyle}>Art</Link>
          <Link to="/shop?category=Fashion" style={navLinkStyle}>Fashion</Link>
          <Link to="/shop?category=Home Decor" style={navLinkStyle}>Decor</Link>
          <Link to="/shop?category=Sale" style={{ ...navLinkStyle, color: 'var(--accent)' }}>Sale</Link>
        </div>

        {/* Right Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            background: 'var(--bg-secondary)', 
            padding: '0.5rem 1.2rem', 
            borderRadius: '50px',
            gap: '0.8rem',
            border: '1.5px solid var(--border)'
          }}>
            <Search size={18} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Search" 
              style={{ 
                background: 'transparent', 
                border: 'none', 
                padding: '0', 
                width: '100px',
                fontSize: '0.9rem',
                fontWeight: '600'
              }} 
            />
          </div>

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="theme-toggle">
             {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <Link to="/favorites" style={{ color: 'var(--text-main)' }}>
            <Heart size={24} />
          </Link>

          <Link to="/cart" style={{ position: 'relative', color: 'var(--text-main)' }}>
            <ShoppingCart size={24} />
            {cartItems.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-8px',
                background: 'var(--accent)',
                color: '#fff',
                borderRadius: '50%',
                padding: '1px 6px',
                fontSize: '0.7rem',
                fontWeight: '900'
              }}>
                {cartItems.reduce((acc, item) => acc + item.qty, 0)}
              </span>
            )}
          </Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginLeft: '0.5rem' }}>
              {(user.role === 'vendor' || user.role === 'admin') && (
                <Link to="/dashboard/seller" style={{ 
                    padding: '0.5rem 1rem', 
                    borderRadius: '4px', 
                    fontSize: '0.75rem', 
                    textTransform: 'uppercase', 
                    fontWeight: '900',
                    background: 'var(--text-main)',
                    color: 'var(--bg-main)'
                }}>
                  Dashboard
                </Link>
              )}
              <button onClick={handleLogout} style={{ color: 'var(--text-main)' }}>
                <LogOut size={22} />
              </button>
            </div>
          ) : (
            <Link to="/login" style={{ color: 'var(--text-main)' }}>
              <UserIcon size={24} />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
