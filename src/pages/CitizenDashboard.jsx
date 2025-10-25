import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import localPickupService from '../services/localPickupService';
import CollectorMap from '../components/CollectorMap';

const CitizenDashboard = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('create');
  const [pickups, setPickups] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    wasteType: 'Plastic',
    address: '',
    city: '',
    preferredDate: '',
    userPhone: '',
    description: ''
  });

  // Redirect to home if not authenticated (unless demo mode)
  useEffect(() => {
    console.log('CitizenDashboard - Auth State:', { user: !!user, loading, userEmail: user?.email });
    
    // Check for demo mode in URL
    const urlParams = new URLSearchParams(window.location.search);
    const demoMode = urlParams.get('demo') === 'true';
    
    if (demoMode) {
      console.log('CitizenDashboard - Running in demo mode');
    }
  }, [user, loading, navigate]);

  // Get user's pickups (Firebase already filters by user)
  const myPickups = pickups; // Firebase service already filters by user email
  const myPoints = myPickups.filter(p => p.status === 'completed').length * 10;

  useEffect(() => {
    // Always connect to Firebase service for real-time updates
    const userEmail = user?.email || 'demo@example.com';
    
    // Listen for real-time pickup updates for this user
    const unsubscribe = localPickupService.onUserPickupsUpdate(userEmail, (updatedPickups) => {
      console.log('Received local pickup updates:', updatedPickups);
      setPickups(updatedPickups);
      setIsConnected(true);
    });

    // Cleanup on unmount
    return () => {
      if (unsubscribe) {
        localPickupService.removeListener(unsubscribe);
      }
    };
  }, [user?.email]);

  // Show loading while authentication is being checked (but allow demo mode)
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌱</div>
          <h2>Loading Citizen Portal...</h2>
        </div>
      </div>
    );
  }

  // Always show dashboard for demo mode
  // Return null if no user (will redirect)
  // if (!user) {
  //   return null;
  // }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const newPickup = {
        ...formData,
        userEmail: user?.email || 'demo@example.com',
        userName: user?.displayName || user?.email?.split('@')[0] || 'Demo User',
        status: 'pending',
        requestDate: new Date().toISOString()
      };

      console.log('Creating pickup with data:', newPickup);
      console.log('Is connected to real-time service:', isConnected);
      
      if (!isConnected) {
        throw new Error('Not connected to real-time service. Please wait and try again.');
      }
      
      const result = await localPickupService.createPickup(newPickup);
      console.log('Pickup created successfully:', result);
      
      // Reset form
      setFormData({
        wasteType: 'Plastic',
        address: '',
        city: '',
        preferredDate: '',
        userPhone: '',
        description: ''
      });
      
      // Switch to requests tab
      setActiveTab('my-requests');
      alert('Pickup request submitted successfully! 🎉');
    } catch (error) {
      console.error('Error creating pickup:', error);
      console.error('Error details:', error.message);
      alert(`Failed to submit pickup request: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending': '#f59e0b',
      'assigned': '#3b82f6',
      'in-progress': '#8b5cf6',
      'completed': '#10b981',
      'cancelled': '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getWasteIcon = (wasteType) => {
    const icons = {
      'Plastic': '🥤',
      'Paper': '📄',
      'E-waste': '📱',
      'Organic': '🍎',
      'Metal': '🔧',
      'Glass': '🍶'
    };
    return icons[wasteType] || '♻️';
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Modern Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '2rem' }}>🌱</span>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: 0 }}>
                  EcoWaste Citizen Portal
                </h1>
              </div>
              <p style={{ opacity: '0.9', margin: 0 }}>
                Welcome back, {user?.email?.split('@')[0] || 'Demo User'}! 👋
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                backgroundColor: isConnected ? 'rgba(255,255,255,0.2)' : 'rgba(239,68,68,0.2)',
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '500',
                border: '1px solid rgba(255,255,255,0.3)'
              }}>
                {isConnected ? '🟢 Live Updates' : '🔴 Connecting...'}
              </div>
              <div style={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '600',
                border: '1px solid rgba(255,255,255,0.3)'
              }}>
                🏆 {myPoints} points
              </div>
              <button onClick={() => user ? logout() : navigate('/')} style={{
                backgroundColor: 'rgba(239,68,68,0.9)',
                color: 'white',
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontWeight: '500'
              }}>
                {user ? 'Logout' : 'Back to Home'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Quick Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📦</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{myPickups.length}</div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Total Requests</div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              {myPickups.filter(p => p.status === 'pending').length}
            </div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Pending</div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              {myPickups.filter(p => p.status === 'completed').length}
            </div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Completed</div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏆</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{myPoints}</div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Eco Points</div>
          </div>
        </div>

        {/* Modern Tabs */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ 
            display: 'flex', 
            backgroundColor: 'white',
            borderRadius: '0.75rem',
            padding: '0.25rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <button
              onClick={() => setActiveTab('create')}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: activeTab === 'create' ? '#10b981' : 'transparent',
                color: activeTab === 'create' ? 'white' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              📝 Request Pickup
            </button>
            <button
              onClick={() => setActiveTab('my-requests')}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: activeTab === 'my-requests' ? '#10b981' : 'transparent',
                color: activeTab === 'my-requests' ? 'white' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              📋 My Requests ({myPickups.length})
            </button>
            <button
              onClick={() => setActiveTab('find-collectors')}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: activeTab === 'find-collectors' ? '#10b981' : 'transparent',
                color: activeTab === 'find-collectors' ? 'white' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              🗺️ Find Collectors
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'create' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: 'bold', 
                color: '#111827',
                margin: '0 0 0.5rem 0'
              }}>
                🚛 Request Waste Pickup
              </h2>
              <p style={{ 
                color: '#6b7280', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                Schedule a pickup for your recyclable waste and earn eco points!
              </p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '600', 
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    ♻️ Waste Type *
                  </label>
                  <select
                    value={formData.wasteType}
                    onChange={(e) => setFormData({...formData, wasteType: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      outline: 'none',
                      backgroundColor: '#f9fafb',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="Plastic">🥤 Plastic</option>
                    <option value="Paper">📄 Paper</option>
                    <option value="E-waste">📱 E-waste</option>
                    <option value="Organic">🍎 Organic</option>
                    <option value="Metal">🔧 Metal</option>
                    <option value="Glass">🍶 Glass</option>
                  </select>
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '600', 
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    📍 Pickup Address *
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    placeholder="123 Main Street, Apartment/Unit (if applicable)"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      outline: 'none',
                      backgroundColor: '#f9fafb'
                    }}
                  />
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '600', 
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    🏙️ City *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      outline: 'none',
                      backgroundColor: '#f9fafb'
                    }}
                  >
                    <option value="">Select your city</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Pune">Pune</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Surat">Surat</option>
                    <option value="Lucknow">Lucknow</option>
                    <option value="Kanpur">Kanpur</option>
                    <option value="Nagpur">Nagpur</option>
                    <option value="Indore">Indore</option>
                    <option value="Thane">Thane</option>
                    <option value="Bhopal">Bhopal</option>
                    <option value="Visakhapatnam">Visakhapatnam</option>
                    <option value="Pimpri-Chinchwad">Pimpri-Chinchwad</option>
                    <option value="Patna">Patna</option>
                    <option value="Vadodara">Vadodara</option>
                    <option value="Ghaziabad">Ghaziabad</option>
                    <option value="Ludhiana">Ludhiana</option>
                    <option value="Agra">Agra</option>
                    <option value="Nashik">Nashik</option>
                    <option value="Faridabad">Faridabad</option>
                    <option value="Meerut">Meerut</option>
                    <option value="Rajkot">Rajkot</option>
                    <option value="Kalyan-Dombivali">Kalyan-Dombivali</option>
                    <option value="Vasai-Virar">Vasai-Virar</option>
                    <option value="Varanasi">Varanasi</option>
                  </select>
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '600', 
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    📅 Preferred Date *
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      outline: 'none',
                      backgroundColor: '#f9fafb'
                    }}
                  />
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: '0.875rem', 
                    fontWeight: '600', 
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    📞 Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.userPhone}
                    onChange={(e) => setFormData({...formData, userPhone: e.target.value})}
                    placeholder="+1-555-123-4567"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      outline: 'none',
                      backgroundColor: '#f9fafb'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <label style={{ 
                  display: 'block', 
                  fontSize: '0.875rem', 
                  fontWeight: '600', 
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}>
                  📝 Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the items to be picked up, quantity, and any special instructions..."
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '100px',
                    backgroundColor: '#f9fafb'
                  }}
                />
              </div>

              <div style={{ 
                backgroundColor: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '0.5rem',
                padding: '1rem',
                marginTop: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem' }}>💡</span>
                  <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#166534', margin: 0 }}>
                    Eco Tips
                  </h3>
                </div>
                <ul style={{ 
                  fontSize: '0.75rem', 
                  color: '#166534',
                  margin: 0,
                  paddingLeft: '1rem',
                  lineHeight: '1.5'
                }}>
                  <li>Clean containers before pickup to earn bonus points</li>
                  <li>Separate different waste types for better recycling</li>
                  <li>Group multiple items for efficient collection</li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  background: isSubmitting 
                    ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)' 
                    : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  padding: '0.875rem 2rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 4px rgba(16, 185, 129, 0.2)',
                  marginTop: '2rem'
                }}
              >
                {isSubmitting ? '⏳ Scheduling...' : '🚛 Schedule Pickup'}
              </button>
            </form>
          </div>
        )}

        {/* My Requests Tab */}
        {activeTab === 'my-requests' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: 'bold', 
                color: '#111827',
                margin: '0 0 0.5rem 0'
              }}>
                📋 My Pickup Requests
              </h2>
              <p style={{ 
                color: '#6b7280', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                Track your waste pickup requests and earned points
              </p>
            </div>

            {myPickups.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                color: '#6b7280'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  No pickup requests yet
                </h3>
                <p style={{ marginBottom: '1.5rem' }}>
                  Create your first pickup request to start earning eco points!
                </p>
                <button
                  onClick={() => setActiveTab('create')}
                  style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  🚛 Request Pickup
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {myPickups.map((pickup) => (
                  <div key={pickup.id} style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
                    backgroundColor: '#fafafa',
                    borderLeft: `4px solid ${getStatusColor(pickup.status)}`
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>
                          {getWasteIcon(pickup.wasteType)}
                        </span>
                        <div>
                          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', margin: 0, color: '#111827' }}>
                            {pickup.wasteType} Pickup
                          </h3>
                          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>
                            Request ID: #{pickup.id}
                          </p>
                        </div>
                      </div>
                      <div style={{
                        backgroundColor: getStatusColor(pickup.status),
                        color: 'white',
                        padding: '0.375rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.025em'
                      }}>
                        {pickup.status}
                      </div>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                          📍 Address
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#111827', fontWeight: '500' }}>
                          {pickup.address}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                          🏙️ City
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#111827', fontWeight: '500' }}>
                          {pickup.city || 'Not specified'}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                          📅 Preferred Date
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#111827', fontWeight: '500' }}>
                          {new Date(pickup.preferredDate).toLocaleDateString()}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                          📞 Contact
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#111827', fontWeight: '500' }}>
                          {pickup.userPhone || 'Not provided'}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                          📝 Request Date
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#111827', fontWeight: '500' }}>
                          {new Date(pickup.requestDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    {pickup.description && (
                      <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: '0.25rem' }}>
                          📝 Description
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.5' }}>
                          {pickup.description}
                        </div>
                      </div>
                    )}
                    
                    {pickup.status === 'completed' && (
                      <div style={{
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        borderRadius: '0.5rem',
                        padding: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <span style={{ fontSize: '1.25rem' }}>🎉</span>
                        <span style={{ fontSize: '0.875rem', color: '#166534', fontWeight: '500' }}>
                          You earned 10 eco points for this pickup!
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Find Collectors Tab */}
        {activeTab === 'find-collectors' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: 'bold', 
                color: '#111827',
                margin: '0 0 0.5rem 0'
              }}>
                🗺️ Find Nearby Collectors
              </h2>
              <p style={{ 
                color: '#6b7280', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                Discover waste collectors in your area and contact them directly
              </p>
            </div>

            <CollectorMap 
              selectedCity={formData.city || 'all'} 
              onCollectorSelect={(collector) => {
                console.log('Selected collector:', collector);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CitizenDashboard;