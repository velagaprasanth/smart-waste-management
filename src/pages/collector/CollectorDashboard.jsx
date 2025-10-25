import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import localPickupService from '../../services/localPickupService';
import CollectorMap from '../../components/CollectorMap';

const CollectorDashboard = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [pickups, setPickups] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState('available');
  const [selectedCity, setSelectedCity] = useState('all');

  // Redirect to home if not authenticated (unless demo mode)
  useEffect(() => {
    console.log('CollectorDashboard - Auth State:', { user: !!user, loading, userEmail: user?.email });
    
    // Check for demo mode in URL
    const urlParams = new URLSearchParams(window.location.search);
    const demoMode = urlParams.get('demo') === 'true';
    
    // Allow demo mode for testing
    if (demoMode) {
      console.log('CollectorDashboard - Running in demo mode');
    }
  }, [user, loading, navigate]);

  // Get assigned pickups for this collector
  const assignedPickups = pickups.filter(pickup => pickup.collectorEmail === (user?.email || 'demo@collector.com'));
  
  // Filter available pickups by city if selected
  const availablePickups = pickups.filter(pickup => {
    const isAvailable = pickup.status === 'pending' && !pickup.collectorEmail;
    if (selectedCity === 'all') return isAvailable;
    return isAvailable && pickup.city === selectedCity;
  });
  
  const completedPickups = assignedPickups.filter(pickup => pickup.status === 'completed');

  // Get unique cities from all pickups for the filter dropdown
  const availableCities = [...new Set(pickups.map(pickup => pickup.city).filter(city => city))].sort();

  useEffect(() => {
    // Always connect to Firebase service for real-time updates
    // Listen for real-time pickup updates for all pickups
    const unsubscribe = localPickupService.onPickupsUpdate((updatedPickups) => {
      console.log('Collector received local pickup updates:', updatedPickups);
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

  const assignPickup = async (pickupId) => {
    try {
      const collectorEmail = user?.email || 'demo@collector.com';
      const collectorName = user?.displayName || user?.email?.split('@')[0] || 'Demo Collector';
      
      await localPickupService.assignPickup(pickupId, collectorEmail, collectorName);
      console.log('Pickup assigned successfully');
    } catch (error) {
      console.error('Error assigning pickup:', error);
      alert('Failed to assign pickup. Please try again.');
    }
  };

  const updatePickupStatus = async (pickupId, newStatus) => {
    try {
      const collectorEmail = user?.email || 'demo@collector.com';
      await localPickupService.updatePickupStatus(pickupId, newStatus, collectorEmail);
      console.log('Pickup status updated successfully');
    } catch (error) {
      console.error('Error updating pickup status:', error);
      alert('Failed to update pickup status. Please try again.');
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

  // Show loading while authentication is being checked
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚛</div>
          <h2>Loading Collector Portal...</h2>
        </div>
      </div>
    );
  }

  // Always show dashboard for demo mode
  // Return null if no user (will redirect)
  // if (!user) {
  //   return null;
  // }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Modern Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '2rem' }}>🚛</span>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: 0 }}>
                  EcoWaste Collector Portal
                </h1>
              </div>
              <p style={{ opacity: '0.9', margin: 0 }}>
                Welcome back, {user?.email?.split('@')[0] || 'Demo Collector'}! 🚀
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
                📊 {assignedPickups.length} Assigned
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
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🆕</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{availablePickups.length}</div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Available</div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📋</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{assignedPickups.length}</div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Assigned</div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚚</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              {assignedPickups.filter(p => p.status === 'in-progress').length}
            </div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>In Progress</div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{completedPickups.length}</div>
            <div style={{ opacity: '0.9', fontSize: '0.875rem' }}>Completed</div>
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
              onClick={() => setActiveTab('available')}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: activeTab === 'available' ? '#3b82f6' : 'transparent',
                color: activeTab === 'available' ? 'white' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              🆕 Available ({availablePickups.length})
            </button>
            <button
              onClick={() => setActiveTab('assigned')}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: activeTab === 'assigned' ? '#3b82f6' : 'transparent',
                color: activeTab === 'assigned' ? 'white' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              📋 My Assignments ({assignedPickups.length})
            </button>
            <button
              onClick={() => setActiveTab('map-view')}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                backgroundColor: activeTab === 'map-view' ? '#3b82f6' : 'transparent',
                color: activeTab === 'map-view' ? 'white' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              🗺️ Map View
            </button>
          </div>
        </div>

        {/* City Filter for Available Pickups */}
        {activeTab === 'available' && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.75rem',
            padding: '1rem 1.5rem',
            marginBottom: '1rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <label style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              minWidth: 'fit-content'
            }}>
              🏙️ Filter by City:
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              style={{
                padding: '0.5rem 0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                fontSize: '0.875rem',
                backgroundColor: '#f9fafb',
                minWidth: '200px'
              }}
            >
              <option value="all">All Cities ({pickups.filter(p => p.status === 'pending' && !p.collectorEmail).length})</option>
              {availableCities.map(city => {
                const cityCount = pickups.filter(p => p.status === 'pending' && !p.collectorEmail && p.city === city).length;
                return (
                  <option key={city} value={city}>
                    {city} ({cityCount})
                  </option>
                );
              })}
            </select>
            <div style={{
              fontSize: '0.75rem',
              color: '#6b7280',
              marginLeft: 'auto'
            }}>
              Showing {availablePickups.length} pickup{availablePickups.length !== 1 ? 's' : ''}
            </div>
          </div>
        )}

        {/* Tab Content */}
        {activeTab === 'available' && (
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
                🆕 Available Pickup Requests
              </h2>
              <p style={{ 
                color: '#6b7280', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                Select pickup requests to assign to yourself
              </p>
            </div>

            {availablePickups.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                color: '#6b7280'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  No available pickups
                </h3>
                <p>All pickup requests have been assigned or completed.</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {availablePickups.map((pickup) => (
                  <div key={pickup.id} style={{
                    border: '2px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
                    backgroundColor: '#fafafa',
                    transition: 'all 0.2s ease'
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
                            From: {pickup.userName}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => assignPickup(pickup.id)}
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                          color: 'white',
                          padding: '0.5rem 1rem',
                          border: 'none',
                          borderRadius: '0.375rem',
                          fontSize: '0.875rem',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        🚛 Assign to Me
                      </button>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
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
                      <div style={{ marginTop: '1rem' }}>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.025em', marginBottom: '0.25rem' }}>
                          📝 Description
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.5' }}>
                          {pickup.description}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Assignments Tab */}
        {activeTab === 'assigned' && (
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
                📋 My Pickup Assignments
              </h2>
              <p style={{ 
                color: '#6b7280', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                Manage your assigned pickup requests and update their status
              </p>
            </div>

            {assignedPickups.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                color: '#6b7280'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  No assignments yet
                </h3>
                <p style={{ marginBottom: '1.5rem' }}>
                  Go to Available tab to pick up some requests!
                </p>
                <button
                  onClick={() => setActiveTab('available')}
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  🆕 View Available
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {assignedPickups.map((pickup) => (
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
                            From: {pickup.userName}
                          </p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
                        {pickup.status === 'assigned' && (
                          <button
                            onClick={() => updatePickupStatus(pickup.id, 'in-progress')}
                            style={{
                              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                              color: 'white',
                              padding: '0.375rem 0.75rem',
                              border: 'none',
                              borderRadius: '0.375rem',
                              fontSize: '0.75rem',
                              fontWeight: '500',
                              cursor: 'pointer'
                            }}
                          >
                            🚚 Start Pickup
                          </button>
                        )}
                        {pickup.status === 'in-progress' && (
                          <button
                            onClick={() => updatePickupStatus(pickup.id, 'completed')}
                            style={{
                              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                              color: 'white',
                              padding: '0.375rem 0.75rem',
                              border: 'none',
                              borderRadius: '0.375rem',
                              fontSize: '0.75rem',
                              fontWeight: '500',
                              cursor: 'pointer'
                            }}
                          >
                            ✅ Complete
                          </button>
                        )}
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
                          Pickup completed successfully! Great work! 🚛
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Map View Tab */}
        {activeTab === 'map-view' && (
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
                🗺️ Collector Network Map
              </h2>
              <p style={{ 
                color: '#6b7280', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                View all waste collectors across Indian cities
              </p>
            </div>

            <CollectorMap 
              selectedCity={selectedCity} 
              onCollectorSelect={(collector) => {
                alert(`Collector Info:\n${collector.name}\nPhone: ${collector.phone}\nSpecialties: ${collector.specialties.join(', ')}`);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectorDashboard;