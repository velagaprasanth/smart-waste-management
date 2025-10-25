import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, userProfile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const getDashboardLink = () => {
    if (!userProfile) return '/';
    switch (userProfile.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'collector':
        return '/collector/dashboard';
      case 'citizen':
      default:
        return '/citizen/dashboard';
    }
  };

  return (
    <header style={{ 
      backgroundColor: 'white', 
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)', 
      position: 'sticky', 
      top: 0, 
      zIndex: 50,
      width: '100vw'
    }}>
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '1rem 2rem', 
        maxWidth: '100%', 
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: '#111827' }}>
          <div style={{
            backgroundColor: '#16a34a',
            color: 'white',
            borderRadius: '50%',
            padding: '0.5rem',
            marginRight: '0.5rem',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            ♻️
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>EcoWaste</span>
        </Link>

        {/* Desktop Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden md:flex">
          <Link to="/" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>
            Home
          </Link>
          <Link to="/education" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>
            Learn
          </Link>
          <Link to="/contact" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>
            Contact
          </Link>
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link 
                to={getDashboardLink()} 
                style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}
              >
                Dashboard
              </Link>
              <span style={{ color: '#4b5563', fontSize: '0.875rem' }}>
                {userProfile?.name || user.email}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#dc2626',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link 
                to="/login" 
                style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: 'block',
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer'
          }}
          className="md:hidden"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div style={{ borderTop: '1px solid #e5e7eb', padding: '1rem' }} className="md:hidden">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <Link 
              to="/" 
              style={{ color: '#4b5563', textDecoration: 'none', padding: '0.5rem' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/education" 
              style={{ color: '#4b5563', textDecoration: 'none', padding: '0.5rem' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Learn
            </Link>
            <Link 
              to="/contact" 
              style={{ color: '#4b5563', textDecoration: 'none', padding: '0.5rem' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            
            {user ? (
              <>
                <Link 
                  to={getDashboardLink()} 
                  style={{ color: '#4b5563', textDecoration: 'none', padding: '0.5rem' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <div style={{ padding: '0.5rem', color: '#4b5563', fontSize: '0.875rem' }}>
                  {userProfile?.name || user.email}
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#dc2626',
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: '0.5rem'
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  style={{ color: '#4b5563', textDecoration: 'none', padding: '0.5rem' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  style={{ color: '#16a34a', textDecoration: 'none', fontWeight: '500', padding: '0.5rem' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;