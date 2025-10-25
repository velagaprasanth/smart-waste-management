import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signin(formData.email, formData.password);
      const userRole = result.user.role;
      
      // Navigate based on user role
      if (userRole === 'collector') {
        navigate('/collector/dashboard');
      } else if (userRole === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/citizen/dashboard');
      }
    } catch (error) {
      setError('Failed to sign in. Please check your credentials.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fillDemoCredentials = (userType) => {
    const credentials = {
      citizen: { email: 'citizen@demo.com', password: 'demo123' },
      admin: { email: 'admin@demo.com', password: 'demo123' },
      collector: { email: 'collector@demo.com', password: 'demo123' }
    };
    setFormData(credentials[userType]);
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '3rem 1rem'
    }}>
      <div style={{ maxWidth: '400px', margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: '#16a34a',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem auto',
            fontSize: '2rem'
          }}>
            ♻️
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
            Sign in to EcoWaste
          </h2>
          <p style={{ color: '#6b7280' }}>
            Welcome back! Please sign in to your account.
          </p>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#16a34a', fontWeight: '500', textDecoration: 'none' }}>
              Create one here
            </Link>
          </p>
        </div>

        {/* Login Form */}
        <div className="card" style={{ borderRadius: '1rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
            {error && (
              <div style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem'
              }}>
                {error}
              </div>
            )}

            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your email"
                style={{ fontSize: '1rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter your password"
                  style={{ fontSize: '1rem', paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#6b7280',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '0.75rem',
                fontSize: '1rem',
                fontWeight: '600',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? '🔄 Signing in...' : '🚀 Sign in'}
            </button>
          </form>

          {/* Demo Accounts */}
          <div style={{ marginTop: '2rem' }}>
            <div style={{ position: 'relative', margin: '1.5rem 0' }}>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '100%', borderTop: '1px solid #e5e7eb' }} />
              </div>
              <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                <span style={{ backgroundColor: 'white', padding: '0 1rem', color: '#6b7280', fontSize: '0.875rem' }}>
                  Try Demo Accounts
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => fillDemoCredentials('citizen')}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '0.875rem'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>👤</span>
                  <div>
                    <div style={{ fontWeight: '600', color: '#111827' }}>Citizen Account</div>
                    <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>citizen@demo.com</div>
                  </div>
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => fillDemoCredentials('admin')}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '0.875rem'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>👨‍💼</span>
                  <div>
                    <div style={{ fontWeight: '600', color: '#111827' }}>Admin Account</div>
                    <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>admin@demo.com</div>
                  </div>
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => fillDemoCredentials('collector')}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '0.875rem'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>🚛</span>
                  <div>
                    <div style={{ fontWeight: '600', color: '#111827' }}>Collector Account</div>
                    <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>collector@demo.com</div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Additional Links */}
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <Link 
            to="/" 
            style={{ color: '#6b7280', fontSize: '0.875rem', textDecoration: 'none' }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;