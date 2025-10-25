import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { realTimeService } from '../services/realTimeService';

function SimpleLanding() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const { signup, signin, logout, user, loading } = useAuth();

  // Debug logging
  useEffect(() => {
    console.log('🎯 SimpleLanding state:', { user: !!user, loading, error });
  }, [user, loading, error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignup) {
        await signup(email, password, { name, role: 'citizen' });
        alert('Account created successfully!');
      } else {
        await signin(email, password);
        alert('Signed in successfully!');
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError(error.message);
      alert(`Error: ${error.message}`);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#f0f8ff'
      }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔥</div>
          <h2 style={{ marginBottom: '1rem' }}>Loading Firebase...</h2>
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            Setting up authentication and database connection
          </p>
          <div style={{ fontSize: '0.875rem', color: '#888' }}>
            If this takes too long, there might be a Firebase configuration issue
          </div>
          <button 
            onClick={() => {
              console.log('🔧 Force stopping loading...');
              window.location.reload();
            }}
            style={{
              marginTop: '2rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer'
            }}
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f0f8ff',
      padding: '2rem'
    }}>
      <div style={{ 
        backgroundColor: 'white', 
        padding: '3rem', 
        borderRadius: '1rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#16a34a' }}>
          🗂️ Smart Waste Management
        </h1>

        {user ? (
          <div style={{ textAlign: 'center' }}>
            <h2>🎉 Welcome, {user.email}!</h2>
            <p>✅ You are successfully logged in with Firebase!</p>
            <p>✅ Smart Waste Management System is ready!</p>
            
            <div style={{ 
              backgroundColor: '#f0f9ff', 
              padding: '1rem', 
              borderRadius: '0.5rem',
              margin: '1rem 0',
              border: '1px solid #3b82f6'
            }}>
              <h3>🎯 Choose Your Role:</h3>
              <p>Select how you want to use the system</p>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <a 
                href="/citizen" 
                style={{ 
                  backgroundColor: '#16a34a',
                  color: 'white',
                  padding: '1rem 1.5rem',
                  borderRadius: '0.5rem',
                  textDecoration: 'none',
                  display: 'inline-block',
                  textAlign: 'center',
                  minWidth: '200px'
                }}
              >
                🏠 <strong>Citizen Portal</strong><br />
                <small>Request waste pickup</small>
              </a>
              
              <a 
                href="/collector" 
                style={{ 
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  padding: '1rem 1.5rem',
                  borderRadius: '0.5rem',
                  textDecoration: 'none',
                  display: 'inline-block',
                  textAlign: 'center',
                  minWidth: '200px'
                }}
              >
                🚚 <strong>Collector Portal</strong><br />
                <small>Accept & complete pickups</small>
              </a>
            </div>
            
            <button 
              onClick={logout}
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                padding: '0.75rem 1.5rem',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
            
            <div style={{
              marginTop: '1rem',
              padding: '0.75rem',
              backgroundColor: '#fef3c7',
              borderRadius: '0.375rem',
              fontSize: '0.875rem',
              color: '#92400e'
            }}>
              💡 This system uses real-time WebSocket updates between all users!
              <br />
              <button 
                onClick={() => {
                  realTimeService.connect();
                  console.log('🔧 Real-time service status:', {
                    connected: realTimeService.isConnected,
                    socket: !!realTimeService.socket
                  });
                  alert(`Real-time connection: ${realTimeService.isConnected ? 'Connected ✅' : 'Disconnected ❌'}`);
                }}
                style={{
                  marginTop: '0.5rem',
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.25rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                🔧 Test Real-Time Connection
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              {isSignup ? 'Create Account' : 'Login'}
            </h2>
            
            {isSignup && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  marginBottom: '1rem',
                  border: '1px solid #ccc',
                  borderRadius: '0.5rem',
                  fontSize: '1rem'
                }}
              />
            )}
            
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                marginBottom: '1rem',
                border: '1px solid #ccc',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
            />
            
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                marginBottom: '1.5rem',
                border: '1px solid #ccc',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
            />
            
            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: '#16a34a',
                color: 'white',
                padding: '0.75rem',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              {isSignup ? 'Create Account' : 'Login'}
            </button>
            
            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              style={{
                width: '100%',
                backgroundColor: 'transparent',
                color: '#16a34a',
                padding: '0.5rem',
                border: '1px solid #16a34a',
                borderRadius: '0.5rem',
                cursor: 'pointer'
              }}
            >
              {isSignup ? 'Already have an account? Login' : 'Need an account? Sign Up'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default SimpleLanding;