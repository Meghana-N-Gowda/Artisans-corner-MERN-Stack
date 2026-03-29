import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User as UserIcon, Loader2, ArrowRight } from 'lucide-react';
import { ThemeContext } from '../App';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme } = useContext(ThemeContext);

  const { user, register } = useAuth();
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
      await register(name, email, password, role);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* Registration Area */}
      <div style={{ flex: '1 1 50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem', order: 1 }}>
        <div className="animate-reveal" style={{ width: '100%', maxWidth: '420px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '900', letterSpacing: '-1.5px', color: 'var(--text-main)' }}>BECOME A MEMBER</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3.5rem', fontSize: '1.2rem', fontWeight: '600', lineHeight: '1.6' }}>Create your Artisan Corner Member profile and get first access to the very best of handmade art.</p>

          {error && (
            <div style={{ color: '#ef4444', marginBottom: '2.5rem', fontSize: '0.95rem', fontWeight: '800', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '4px' }}>
              {error}
            </div>
          )}

          <form onSubmit={submitHandler}>
            <div style={{ marginBottom: '1.2rem' }}>
              <input 
                type="text" 
                placeholder="Full Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ padding: '1.3rem', borderRadius: '4px', border: '1.5px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
              />
            </div>

            <div style={{ marginBottom: '1.2rem' }}>
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ padding: '1.3rem', borderRadius: '4px', border: '1.5px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
              />
            </div>

            <div style={{ marginBottom: '1.2rem' }}>
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ padding: '1.3rem', borderRadius: '4px', border: '1.5px solid var(--border)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
              />
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: '900', marginBottom: '1rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Join As</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  style={{ 
                    flex: 1, 
                    padding: '1.2rem', 
                    borderRadius: '4px', 
                    background: role === 'buyer' ? 'var(--text-main)' : 'var(--bg-main)',
                    color: role === 'buyer' ? 'var(--bg-main)' : 'var(--text-main)',
                    border: '1.5px solid var(--text-main)',
                    fontWeight: '900',
                    fontSize: '0.95rem',
                    textTransform: 'uppercase'
                  }}
                >
                  BUYER
                </button>
                <button
                  type="button"
                  onClick={() => setRole('vendor')}
                  style={{ 
                    flex: 1, 
                    padding: '1.2rem', 
                    borderRadius: '4px', 
                    background: role === 'vendor' ? 'var(--text-main)' : 'var(--bg-main)',
                    color: role === 'vendor' ? 'var(--bg-main)' : 'var(--text-main)',
                    border: '1.5px solid var(--text-main)',
                    fontWeight: '900',
                    fontSize: '0.95rem',
                    textTransform: 'uppercase'
                  }}
                >
                  VENDOR
                </button>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: '600' }}>
              By creating an account, I agree to Artisan Corner's <Link to="#" style={{ textDecoration: 'underline', color: 'var(--text-main)' }}>Privacy Policy</Link> and <Link to="#" style={{ textDecoration: 'underline', color: 'var(--text-main)' }}>Terms of Use</Link>.
            </p>

            <button 
              type="submit" 
              className="btn btn-black" 
              style={{ width: '100%', padding: '1.4rem', borderRadius: '50px', textTransform: 'uppercase', fontWeight: '900', fontSize: '1rem' }}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Join the Community'}
            </button>
          </form>

          <p style={{ marginTop: '3.5rem', textAlign: 'center', color: 'var(--text-main)', fontSize: '1rem', fontWeight: '600' }}>
            Already a Member? <Link to="/login" style={{ fontWeight: 900, textDecoration: 'underline', marginLeft: '0.4rem' }}>Sign In.</Link>
          </p>
        </div>
      </div>

      {/* Decorative Brand Area (Nike Inverted Logic) Area */}
      <div style={{ 
        flex: '1 1 50%', 
        background: 'var(--text-main)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '5rem',
        overflow: 'hidden',
        order: 2,
        position: 'relative'
      }}>
         <div style={{ textAlign: 'center', color: 'var(--bg-main)', zIndex: 10 }}>
            <h1 style={{ 
                fontSize: '15vw', 
                opacity: 0.1, 
                letterSpacing: '-15px', 
                position: 'absolute', 
                top: '50%', 
                left: '75%', 
                transform: 'translate(-50%, -50%)', 
                whiteSpace: 'nowrap', 
                fontWeight: '950',
                color: 'var(--bg-main)',
                pointerEvents: 'none'
            }}>
                CRAFTSMAN
            </h1>
            <div style={{ position: 'relative', zIndex: 10 }}>
               <img 
                 src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop" 
                 style={{ 
                   width: '85%', 
                   filter: `grayscale(1) brightness(${theme === 'dark' ? '1.5' : '0.4'})`,
                   borderRadius: '4px',
                   boxShadow: `0 30px 60px rgba(0,0,0,0.5)`
                 }} 
               />
               <p style={{ marginTop: '3rem', fontSize: '1.8rem', fontWeight: '300', fontStyle: 'italic', letterSpacing: '-0.5px' }}>"Creation is the highest form of freedom."</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Register;
