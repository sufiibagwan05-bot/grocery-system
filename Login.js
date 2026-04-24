import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login({ setUser }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState(""); 

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    const namePart = email.split('@')[0];
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

    setTimeout(() => {
      setLoading(false);
      setUser({ name: formattedName }); 
      navigate('/'); 
    }, 1200);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <span className="logo-icon" style={{fontSize: '3rem'}}>🌿</span>
          <h2>Welcome Back</h2>
        </div>
        
        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>

        {/* --- ADDED THIS BACK TO USE THE 'Link' IMPORT --- */}
        <div className="login-footer" style={{ marginTop: '20px', fontSize: '0.9rem' }}>
          <p style={{ color: 'var(--text-sub)' }}>
            Don't have an account? <Link to="/" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'none' }}>Sign Up</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;