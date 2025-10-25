import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

function TestFirebase() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Test User');
  const [message, setMessage] = useState('');
  const { signup, signin, logout, user, loading } = useAuth();

  const handleSignup = async () => {
    try {
      setMessage('Creating account...');
      await signup(email, password, { name, role: 'citizen' });
      setMessage('Account created successfully!');
    } catch (error) {
      setMessage(`Signup Error: ${error.message}`);
    }
  };

  const handleSignin = async () => {
    try {
      setMessage('Signing in...');
      await signin(email, password);
      setMessage('Signed in successfully!');
    } catch (error) {
      setMessage(`Signin Error: ${error.message}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setMessage('Logged out successfully!');
    } catch (error) {
      setMessage(`Logout Error: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Firebase Test</h1>
      
      {loading && <p>Loading...</p>}
      
      {user ? (
        <div>
          <h2>Welcome! You are logged in</h2>
          <p>Email: {user.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <h2>Please login or signup</h2>
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '100%' }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '100%' }}
            />
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '100%' }}
            />
          </div>
          <button onClick={handleSignup} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>
            Sign Up
          </button>
          <button onClick={handleSignin} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>
            Sign In
          </button>
        </div>
      )}
      
      {message && (
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          backgroundColor: '#f0f0f0', 
          borderRadius: '4px' 
        }}>
          {message}
        </div>
      )}
    </div>
  );
}

export default TestFirebase;