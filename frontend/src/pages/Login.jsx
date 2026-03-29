import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { ThemeContext } from '../App';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme } = useContext(ThemeContext);

  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: '90vh', background: 'var(--bg-main)' }}>
      {/* Left Area (Lifestyle Nike Context) */}
      <div style={{ 
        flex: '1 1 50%', 
        background: 'var(--bg-secondary)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '5rem',
        overflow: 'hidden',
        position: 'relative'
      }}>
         <div style={{ textAlign: 'center', zIndex: 10 }}>
            {/* Massive background text */}
            <h1 style={{ 
                fontSize: '12vw', 
                opacity: 0.05, 
                letterSpacing: '-12px', 
                position: 'absolute', 
                top: '50%', 
                left: '25%', 
                transform: 'translate(-50%, -50%) rotate(-15deg)', 
                whiteSpace: 'nowrap',
                fontWeight: '900',
                color: 'var(--text-main)',
                pointerEvents: 'none'
            }}>
              ARTISAN CORNER
            </h1>
            
            <div style={{ position: 'relative' }}>
               <img 
                 src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop" 
                 style={{ 
                   width: '85%', 
                   transform: 'rotate(-20deg) scale(1.1)', 
                   filter: `drop-shadow(0 25px 60px rgba(0,0,0,${theme === 'dark' ? '0.6' : '0.2'})) ${theme === 'dark' ? 'grayscale(0.5) brightness(0.7)' : 'none'}`,
                   borderRadius: '4px' 
                 }} 
               />
               <div style={{ position: 'absolute', bottom: '-4rem', left: '10%' }}>
                  <p style={{ color: 'var(--text-main)', fontStyle: 'italic', fontWeight: '800', fontSize: '1.2rem', opacity: 0.8 }}>"Every drop counts."</p>
               </div>
            </div>
         </div>
      </div>

      {/* Right Login Form */}
      <div style={{ flex: '1 1 50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem' }}>
        <div className="animate-reveal" style={{ width: '100%', maxWidth: '380px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.8rem', fontWeight: '900', letterSpacing: '-1.5px', color: 'var(--text-main)' }}>YOUR ACCOUNT</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3.5rem', fontSize: '1.1rem', fontWeight: '600' }}>Enter your email to join us or sign in.</p>

          {error && (
            <div style={{ color: '#ef4444', marginBottom: '2rem', fontSize: '0.95rem', fontWeight: '800', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '4px' }}>
              {error}
            </div>
          )}

          <form onSubmit={submitHandler}>
            <div style={{ marginBottom: '1.5rem' }}>
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ 
                    padding: '1.2rem', 
                    borderRadius: '4px', 
                    border: '1.5px solid var(--border)',
                    background: 'var(--bg-main)',
                    color: 'var(--text-main)'
                }}
              />
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ 
                    padding: '1.2rem', 
                    borderRadius: '4px', 
                    border: '1.5px solid var(--border)',
                    background: 'var(--bg-main)',
                    color: 'var(--text-main)'
                }}
              />
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2.5rem', fontWeight: '600', lineHeight: 1.6 }}>
              By continuing, I agree to Artisan Corner's <Link to="#" style={{ textDecoration: 'underline', color: 'var(--text-main)' }}>Privacy Policy</Link> and <Link to="#" style={{ textDecoration: 'underline', color: 'var(--text-main)' }}>Terms of Use</Link>.
            </p>

            <button 
              type="submit" 
              className="btn btn-black" 
              style={{ width: '100%', padding: '1.4rem', borderRadius: '50px', textTransform: 'uppercase', fontWeight: '900', fontSize: '1rem' }}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Sign In'}
            </button>
          </form>

          <p style={{ marginTop: '3.5rem', textAlign: 'center', color: 'var(--text-main)', fontSize: '1rem', fontWeight: '600' }}>
            Not a Member? <Link to="/register" style={{ fontWeight: 900, textDecoration: 'underline', marginLeft: '0.4rem' }}>Join Us.</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
