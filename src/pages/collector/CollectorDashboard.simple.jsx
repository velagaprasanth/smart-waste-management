import { useState, useEffect, useCallback } from 'react';
import { firebasePickupService } from '../../api/firebase-services';
import { useAuth } from '../../contexts/AuthContext';

function CollectorDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('available');
  const { user } = useAuth();
  
  // Data states
  const [availableRequests, setAvailableRequests] = useState([]);
  const [assignedRequests, setAssignedRequests] = useState([]);
  const [stats, setStats] = useState({
    availableCount: 0,
    assignedCount: 0,
    completedToday: 0,
    totalEarnings: 0
  });

  // Fetch data with real-time updates
  useEffect(() => {
    if (user) {
      fetchCollectorData();
      
      // Set up real-time listener for available pickups
      const unsubscribeAvailable = firebasePickupService.subscribeToAvailablePickups((snapshot) => {
        const pickups = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            pickups.push(childSnapshot.val());
          });
        }
        console.log('🔄 Real-time update - Available pickups:', pickups.length);
        setAvailableRequests(pickups);
        
        // Update stats
        setStats(prevStats => ({
          ...prevStats,
          availableCount: pickups.length
        }));
      });
      
      return () => {
        if (unsubscribeAvailable) unsubscribeAvailable();
      };
    }
  }, [user, fetchCollectorData]);

  const fetchCollectorData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch available requests
      const availableResponse = await firebasePickupService.getAvailablePickups();
      const available = availableResponse.pickups || [];
      setAvailableRequests(available);

      // Fetch assigned requests
      const assignedResponse = await firebasePickupService.getAssignedPickups(user?.uid);
      const assigned = assignedResponse.pickups || [];
      setAssignedRequests(assigned);

      // Calculate stats
      const today = new Date().toISOString().split('T')[0];
      const completedToday = assigned.filter(req => 
        req.status === 'completed' && 
        req.completedAt && 
        req.completedAt.startsWith(today)
      ).length;

      const totalEarnings = assigned
        .filter(req => req.status === 'completed')
        .reduce((sum, req) => sum + (req.points * 0.1), 0); // Example: $0.10 per point

      setStats({
        availableCount: available.length,
        assignedCount: assigned.filter(req => req.status === 'assigned').length,
        completedToday,
        totalEarnings: totalEarnings.toFixed(2)
      });

    } catch (error) {
      console.error('Error fetching collector data:', error);
      setError('Failed to load collector data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  const handleAcceptRequest = async (requestId) => {
    try {
      setError('');
      await firebasePickupService.acceptPickup(requestId, user?.uid);
      
      // Refresh data
      await fetchCollectorData();
      
      alert('Request accepted successfully!');
    } catch (error) {
      console.error('Error accepting request:', error);
      setError('Failed to accept request. It may have been accepted by another collector.');
    }
  };

  const handleCompleteRequest = async (requestId) => {
    try {
      setError('');
      await firebasePickupService.completePickup(requestId, user?.uid);
      
      // Refresh data
      await fetchCollectorData();
      
      alert('Request marked as completed!');
    } catch (error) {
      console.error('Error completing request:', error);
      setError('Failed to complete request.');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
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

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#f9fafb'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
          <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>Loading collector dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Error Message */}
        {error && (
          <div style={{
            marginBottom: '2rem',
            padding: '1rem',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '0.5rem',
            color: '#dc2626'
          }}>
            <p>{error}</p>
            <button 
              onClick={fetchCollectorData}
              style={{
                marginTop: '0.5rem',
                color: '#dc2626',
                textDecoration: 'underline',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Try again
            </button>
          </div>
        )}

        {/* Header */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
            Collector Dashboard
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1.125rem', marginBottom: '1rem' }}>
            Accept pickup requests and manage your tasks
          </p>
          <button 
            onClick={fetchCollectorData}
            disabled={loading}
            style={{
              backgroundColor: loading ? '#9ca3af' : '#3b82f6',
              color: 'white',
              padding: '0.5rem 1rem',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem'
            }}
          >
            {loading ? '🔄 Refreshing...' : '🔄 Refresh Data'}
          </button>
        </div>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.availableCount}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Available Requests</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.assignedCount}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>My Tasks</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.completedToday}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Completed Today</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>${stats.totalEarnings}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Earnings</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ 
            display: 'flex', 
            borderBottom: '1px solid #e5e7eb',
            gap: '2rem'
          }}>
            <button
              onClick={() => setActiveTab('available')}
              style={{
                padding: '0.75rem 0',
                borderBottom: activeTab === 'available' ? '2px solid #16a34a' : '2px solid transparent',
                background: 'none',
                border: 'none',
                color: activeTab === 'available' ? '#16a34a' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Available Requests ({stats.availableCount})
            </button>
            <button
              onClick={() => setActiveTab('assigned')}
              style={{
                padding: '0.75rem 0',
                borderBottom: activeTab === 'assigned' ? '2px solid #16a34a' : '2px solid transparent',
                background: 'none',
                border: 'none',
                color: activeTab === 'assigned' ? '#16a34a' : '#6b7280',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              My Tasks ({stats.assignedCount})
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'available' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              Available Pickup Requests
            </h2>
            {availableRequests.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                  No Available Requests
                </h3>
                <p style={{ color: '#6b7280' }}>
                  Check back later for new pickup requests to accept.
                </p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {availableRequests.map((request) => (
                  <div key={request.id} style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '2rem', marginRight: '0.75rem' }}>
                            {getWasteIcon(request.wasteType)}
                          </span>
                          <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>
                              {request.wasteType} Collection
                            </h3>
                            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                              Requested by: {request.userName}
                            </p>
                          </div>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                          <p style={{ color: '#374151', marginBottom: '0.25rem' }}>
                            <strong>Address:</strong> {request.address}
                          </p>
                          <p style={{ color: '#374151', marginBottom: '0.25rem' }}>
                            <strong>Preferred Date:</strong> {formatDate(request.preferredDate)}
                          </p>
                          <p style={{ color: '#374151', marginBottom: '0.25rem' }}>
                            <strong>Contact:</strong> {request.userPhone}
                          </p>
                          {request.description && (
                            <p style={{ color: '#374151', marginTop: '0.5rem' }}>
                              <strong>Details:</strong> {request.description}
                            </p>
                          )}
                        </div>
                        <div style={{ 
                          display: 'inline-block',
                          backgroundColor: '#dcfce7',
                          color: '#166534',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: '500'
                        }}>
                          +{request.points} points
                        </div>
                      </div>
                      <button
                        onClick={() => handleAcceptRequest(request.id)}
                        style={{
                          backgroundColor: '#16a34a',
                          color: 'white',
                          padding: '0.75rem 1.5rem',
                          borderRadius: '0.5rem',
                          border: 'none',
                          fontWeight: '500',
                          cursor: 'pointer',
                          marginLeft: '1rem'
                        }}
                      >
                        Accept Task
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'assigned' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              My Assigned Tasks
            </h2>
            {assignedRequests.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                  No Assigned Tasks
                </h3>
                <p style={{ color: '#6b7280' }}>
                  Accept some pickup requests to see them here.
                </p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {assignedRequests.map((request) => (
                  <div key={request.id} style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '2rem', marginRight: '0.75rem' }}>
                            {getWasteIcon(request.wasteType)}
                          </span>
                          <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>
                              {request.wasteType} Collection
                            </h3>
                            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                              Customer: {request.userName}
                            </p>
                          </div>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                          <p style={{ color: '#374151', marginBottom: '0.25rem' }}>
                            <strong>Address:</strong> {request.address}
                          </p>
                          <p style={{ color: '#374151', marginBottom: '0.25rem' }}>
                            <strong>Contact:</strong> {request.userPhone}
                          </p>
                          <p style={{ color: '#374151', marginBottom: '0.25rem' }}>
                            <strong>Status:</strong> 
                            <span style={{
                              backgroundColor: request.status === 'completed' ? '#dcfce7' : '#fef3c7',
                              color: request.status === 'completed' ? '#166534' : '#92400e',
                              padding: '0.125rem 0.5rem',
                              borderRadius: '0.25rem',
                              fontSize: '0.75rem',
                              marginLeft: '0.5rem'
                            }}>
                              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                            </span>
                          </p>
                          {request.description && (
                            <p style={{ color: '#374151', marginTop: '0.5rem' }}>
                              <strong>Details:</strong> {request.description}
                            </p>
                          )}
                        </div>
                        <div style={{ 
                          display: 'inline-block',
                          backgroundColor: '#dcfce7',
                          color: '#166534',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: '500'
                        }}>
                          +{request.points} points
                        </div>
                      </div>
                      {request.status === 'assigned' && (
                        <button
                          onClick={() => handleCompleteRequest(request.id)}
                          style={{
                            backgroundColor: '#059669',
                            color: 'white',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            fontWeight: '500',
                            cursor: 'pointer',
                            marginLeft: '1rem'
                          }}
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CollectorDashboard;