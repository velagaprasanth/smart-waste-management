import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { pickupService, userService, rewardsService, reportsService } from '../../api/services';

function CitizenDashboard() {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showPickupForm, setShowPickupForm] = useState(false);
  const [showComplaintForm, setShowComplaintForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form states
  const [pickupForm, setPickupForm] = useState({
    wasteType: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    description: '',
    photo: null
  });
  
  const [complaintForm, setComplaintForm] = useState({
    subject: '',
    location: '',
    description: '',
    priority: 'medium',
    photo: null
  });

  // Real data states
  const [stats, setStats] = useState({
    totalPickups: 0,
    totalPoints: 0,
    pendingRequests: 0,
    completedPickups: 0,
    complaintsSubmitted: 0,
    rewardsEarned: 0
  });

  const [pickupRequests, setPickupRequests] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [rewards, setRewards] = useState([]);

  // Load data from API
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load user stats
      const userStats = await userService.getStats();
      setStats(userStats);

      // Load pickup requests
      const pickups = await pickupService.getUserPickups();
      setPickupRequests(pickups);

      // Load complaints/reports
      const userComplaints = await reportsService.getUserReports();
      setComplaints(userComplaints);

      // Load available rewards
      const availableRewards = await rewardsService.getAvailableRewards();
      setRewards(availableRewards);

    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePickupSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const pickupData = {
        wasteType: pickupForm.wasteType,
        address: pickupForm.address,
        preferredDate: pickupForm.preferredDate,
        preferredTime: pickupForm.preferredTime,
        description: pickupForm.description,
        photo: pickupForm.photo
      };

      await pickupService.createPickupRequest(pickupData);
      
      // Refresh the pickup requests
      const updatedPickups = await pickupService.getUserPickups();
      setPickupRequests(updatedPickups);

      // Refresh stats
      const updatedStats = await userService.getStats();
      setStats(updatedStats);

      setShowPickupForm(false);
      setPickupForm({
        wasteType: '',
        address: '',
        preferredDate: '',
        preferredTime: '',
        description: '',
        photo: null
      });
      alert('Pickup request submitted successfully!');
    } catch (error) {
      alert('Failed to submit pickup request. Please try again.');
      console.error('Pickup submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const complaintData = {
        subject: complaintForm.subject,
        location: complaintForm.location,
        description: complaintForm.description,
        priority: complaintForm.priority,
        photo: complaintForm.photo
      };

      await reportsService.createReport(complaintData);
      
      // Refresh complaints
      const updatedComplaints = await reportsService.getUserReports();
      setComplaints(updatedComplaints);

      setShowComplaintForm(false);
      setComplaintForm({
        subject: '',
        location: '',
        description: '',
        priority: 'medium',
        photo: null
      });
      alert('Complaint submitted successfully!');
    } catch (error) {
      alert('Failed to submit complaint. Please try again.');
      console.error('Complaint submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = (e, formType) => {
    const file = e.target.files[0];
    if (formType === 'pickup') {
      setPickupForm({ ...pickupForm, photo: file });
    } else {
      setComplaintForm({ ...complaintForm, photo: file });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return { bg: '#fef3c7', color: '#92400e' };
      case 'collected':
        return { bg: '#dbeafe', color: '#1e40af' };
      case 'completed':
        return { bg: '#dcfce7', color: '#166534' };
      case 'in-progress':
        return { bg: '#fde68a', color: '#b45309' };
      case 'resolved':
        return { bg: '#dcfce7', color: '#166534' };
      default:
        return { bg: '#f3f4f6', color: '#374151' };
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'collected':
        return '🚛';
      case 'completed':
        return '✅';
      case 'in-progress':
        return '🔄';
      case 'resolved':
        return '✅';
      default:
        return '📋';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ padding: '2rem 1rem' }}>
      <div className="container">
        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔄</div>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>Loading your dashboard...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{ 
            background: '#fef2f2', 
            border: '1px solid #fecaca', 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            <p style={{ color: '#dc2626', fontSize: '1.125rem' }}>⚠️ {error}</p>
            <button 
              onClick={loadDashboardData}
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                background: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer'
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Main Dashboard Content */}
        {!loading && !error && (
          <>
        {/* Welcome Header */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
            Welcome back, {userProfile?.name || 'User'}! 👋
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>
            Manage your waste pickup requests and track your environmental impact.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6" style={{ marginBottom: '2rem' }}>
          <div className="card text-center" style={{ 
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: 'white',
            borderRadius: '1rem'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.totalPickups}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Total Pickups</div>
          </div>
          <div className="card text-center" style={{ 
            background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
            color: 'white',
            borderRadius: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2rem', marginRight: '0.5rem' }}>⭐</span>
              <span style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.totalPoints}</span>
            </div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Reward Points</div>
          </div>
          <div className="card text-center" style={{ 
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            borderRadius: '1rem'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.pendingRequests}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Pending Requests</div>
          </div>
          <div className="card text-center" style={{ 
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            color: 'white',
            borderRadius: '1rem'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.completedPickups}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Completed</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginBottom: '2rem',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button
            onClick={() => setShowPickupForm(true)}
            className="btn-primary"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              padding: '1rem 1.5rem',
              fontSize: '1rem',
              borderRadius: '0.5rem'
            }}
          >
            📋 Submit Pickup Request
          </button>
          <button
            onClick={() => setShowComplaintForm(true)}
            className="btn-secondary"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              padding: '1rem 1.5rem',
              fontSize: '1rem',
              borderRadius: '0.5rem'
            }}
          >
            📝 Submit Feedback/Complaint
          </button>
          <button
            className="btn-outline"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              padding: '1rem 1.5rem',
              fontSize: '1rem',
              borderRadius: '0.5rem'
            }}
          >
            📍 Find Collection Centers
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ borderBottom: '2px solid #e5e7eb', marginBottom: '2rem' }}>
          <nav style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {['overview', 'pickups', 'tracking', 'rewards', 'history', 'complaints'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '1rem 0',
                  borderBottom: activeTab === tab ? '2px solid #16a34a' : '2px solid transparent',
                  color: activeTab === tab ? '#16a34a' : '#6b7280',
                  fontWeight: activeTab === tab ? '600' : '500',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  textTransform: 'capitalize'
                }}
              >
                {tab === 'pickups' && '📋 '}
                {tab === 'tracking' && '📍 '}
                {tab === 'rewards' && '🏆 '}
                {tab === 'history' && '📊 '}
                {tab === 'complaints' && '📝 '}
                {tab === 'overview' && '🏠 '}
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Recent Activity
              </h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {pickupRequests.slice(0, 3).map((request) => {
                  const statusStyle = getStatusColor(request.status);
                  return (
                    <div key={request.id} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      padding: '1rem',
                      backgroundColor: '#f9fafb',
                      borderRadius: '0.5rem',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ fontSize: '2rem' }}>
                          {request.type === 'Plastic' && '🥤'}
                          {request.type === 'Paper' && '📄'}
                          {request.type === 'E-waste' && '📱'}
                          {request.type === 'Organic' && '🍎'}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: '#111827' }}>{request.type} Collection</div>
                          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{request.address}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.color,
                          padding: '0.25rem 0.75rem',
                          borderRadius: '1rem',
                          fontSize: '0.875rem',
                          fontWeight: '500',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}>
                          {getStatusIcon(request.status)}
                          {request.status}
                        </span>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
                          {request.date}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pickups' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {pickupRequests.map((request) => {
              const statusStyle = getStatusColor(request.status);
              return (
                <div key={request.id} className="card" style={{ borderRadius: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '3rem' }}>
                        {request.type === 'Plastic' && '🥤'}
                        {request.type === 'Paper' && '📄'}
                        {request.type === 'E-waste' && '📱'}
                        {request.type === 'Organic' && '🍎'}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827' }}>
                          {request.type} Collection
                        </h3>
                        <p style={{ color: '#6b7280' }}>{request.address}</p>
                        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                          Scheduled: {request.date} at {request.time}
                        </p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        backgroundColor: statusStyle.bg,
                        color: statusStyle.color,
                        padding: '0.5rem 1rem',
                        borderRadius: '1rem',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        {getStatusIcon(request.status)}
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
                        +{request.points} points
                      </div>
                    </div>
                  </div>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                    <strong>Description:</strong> {request.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'tracking' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {pickupRequests.map((request) => (
              <div key={request.id} className="card" style={{ borderRadius: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                  {request.type} Collection - Request #{request.id}
                </h3>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {request.trackingSteps.map((step, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: '2rem',
                        height: '2rem',
                        borderRadius: '50%',
                        backgroundColor: step.completed ? '#16a34a' : '#e5e7eb',
                        color: step.completed ? 'white' : '#6b7280',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold'
                      }}>
                        {step.completed ? '✓' : index + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          fontWeight: '600', 
                          color: step.completed ? '#111827' : '#6b7280' 
                        }}>
                          {step.step}
                        </div>
                        {step.date && (
                          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                            {step.date}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'rewards' && (
          <div>
            <div className="card" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏆</div>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
                {stats.totalPoints} Points Earned
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                Keep recycling to earn more points and unlock amazing rewards!
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rewards.map((reward, index) => (
                <div key={index} className="card" style={{ 
                  textAlign: 'center',
                  borderRadius: '1rem',
                  border: reward.available ? '2px solid #16a34a' : '2px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                    {reward.name.includes('Movie') && '🎬'}
                    {reward.name.includes('Shopping') && '🛒'}
                    {reward.name.includes('Tree') && '🌱'}
                    {reward.name.includes('Bottle') && '🍶'}
                    {reward.name.includes('Bag') && '🛍️'}
                  </div>
                  <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{reward.name}</h4>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>
                    {reward.points} points
                  </p>
                  <button
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      fontWeight: '500',
                      cursor: reward.available ? 'pointer' : 'not-allowed',
                      backgroundColor: reward.available ? '#16a34a' : '#e5e7eb',
                      color: reward.available ? 'white' : '#9ca3af'
                    }}
                    disabled={!reward.available}
                  >
                    {reward.available ? 'Redeem' : `Need ${reward.points - stats.totalPoints} more`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Pickup History
              </h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {pickupRequests.filter(r => r.status === 'completed').map((request) => (
                  <div key={request.id} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    padding: '1rem',
                    backgroundColor: '#f0fdf4',
                    borderRadius: '0.5rem',
                    border: '1px solid #bbf7d0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '2rem' }}>
                        {request.type === 'Plastic' && '🥤'}
                        {request.type === 'Paper' && '📄'}
                        {request.type === 'E-waste' && '📱'}
                        {request.type === 'Organic' && '🍎'}
                      </div>
                      <div>
                        <div style={{ fontWeight: '600', color: '#111827' }}>{request.type} Collection</div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{request.date}</div>
                      </div>
                    </div>
                    <div style={{ 
                      color: '#16a34a', 
                      fontWeight: '600', 
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      ⭐ +{request.points} points
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div>
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Feedback & Complaints
              </h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {complaints.map((complaint) => {
                  const statusStyle = getStatusColor(complaint.status);
                  return (
                    <div key={complaint.id} style={{ 
                      padding: '1rem',
                      backgroundColor: '#f9fafb',
                      borderRadius: '0.5rem',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                        <h4 style={{ fontWeight: '600', color: '#111827' }}>{complaint.subject}</h4>
                        <span style={{
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.color,
                          padding: '0.25rem 0.75rem',
                          borderRadius: '1rem',
                          fontSize: '0.75rem',
                          fontWeight: '500'
                        }}>
                          {complaint.status}
                        </span>
                      </div>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {complaint.description}
                      </p>
                      <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                        Submitted: {complaint.date}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Pickup Request Modal */}
        {showPickupForm && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
                Submit Pickup Request
              </h3>
              <form onSubmit={handlePickupSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Waste Type *
                  </label>
                  <select
                    value={pickupForm.wasteType}
                    onChange={(e) => setPickupForm({ ...pickupForm, wasteType: e.target.value })}
                    required
                    className="input-field"
                  >
                    <option value="">Select waste type</option>
                    <option value="plastic">🥤 Plastic</option>
                    <option value="paper">📄 Paper</option>
                    <option value="e-waste">📱 E-waste</option>
                    <option value="organic">🍎 Organic</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Address *
                  </label>
                  <textarea
                    value={pickupForm.address}
                    onChange={(e) => setPickupForm({ ...pickupForm, address: e.target.value })}
                    required
                    rows={3}
                    className="input-field"
                    placeholder="Enter complete address with landmarks"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      value={pickupForm.preferredDate}
                      onChange={(e) => setPickupForm({ ...pickupForm, preferredDate: e.target.value })}
                      required
                      className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                      Preferred Time *
                    </label>
                    <select
                      value={pickupForm.preferredTime}
                      onChange={(e) => setPickupForm({ ...pickupForm, preferredTime: e.target.value })}
                      required
                      className="input-field"
                    >
                      <option value="">Select time slot</option>
                      <option value="08:00-10:00">8:00 AM - 10:00 AM</option>
                      <option value="10:00-12:00">10:00 AM - 12:00 PM</option>
                      <option value="12:00-14:00">12:00 PM - 2:00 PM</option>
                      <option value="14:00-16:00">2:00 PM - 4:00 PM</option>
                      <option value="16:00-18:00">4:00 PM - 6:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Description
                  </label>
                  <textarea
                    value={pickupForm.description}
                    onChange={(e) => setPickupForm({ ...pickupForm, description: e.target.value })}
                    rows={3}
                    className="input-field"
                    placeholder="Describe the waste items (quantity, condition, etc.)"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Upload Photo
                  </label>
                  <input
                    type="file"
                    onChange={(e) => handlePhotoUpload(e, 'pickup')}
                    accept="image/*"
                    className="input-field"
                    style={{ padding: '0.5rem' }}
                  />
                  <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                    Optional: Add a photo of the waste items
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ flex: 1 }}
                  >
                    Submit Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPickupForm(false)}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: '2px solid #e5e7eb',
                      backgroundColor: 'white',
                      color: '#374151',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Complaint Form Modal */}
        {showComplaintForm && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
                Submit Feedback/Complaint
              </h3>
              <form onSubmit={handleComplaintSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={complaintForm.subject}
                    onChange={(e) => setComplaintForm({ ...complaintForm, subject: e.target.value })}
                    required
                    className="input-field"
                    placeholder="Brief subject of your feedback/complaint"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Location
                  </label>
                  <input
                    type="text"
                    value={complaintForm.location}
                    onChange={(e) => setComplaintForm({ ...complaintForm, location: e.target.value })}
                    className="input-field"
                    placeholder="Location related to the complaint (if applicable)"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Priority
                  </label>
                  <select
                    value={complaintForm.priority}
                    onChange={(e) => setComplaintForm({ ...complaintForm, priority: e.target.value })}
                    className="input-field"
                  >
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                    <option value="urgent">🚨 Urgent</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Description *
                  </label>
                  <textarea
                    value={complaintForm.description}
                    onChange={(e) => setComplaintForm({ ...complaintForm, description: e.target.value })}
                    required
                    rows={4}
                    className="input-field"
                    placeholder="Provide detailed description of your feedback or complaint"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#374151' }}>
                    Upload Photo
                  </label>
                  <input
                    type="file"
                    onChange={(e) => handlePhotoUpload(e, 'complaint')}
                    accept="image/*"
                    className="input-field"
                    style={{ padding: '0.5rem' }}
                  />
                  <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                    Optional: Add a photo to support your complaint
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ flex: 1 }}
                  >
                    Submit Complaint
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowComplaintForm(false)}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: '2px solid #e5e7eb',
                      backgroundColor: 'white',
                      color: '#374151',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        </>
        )}
      </div>
    </div>
  );
}

export default CitizenDashboard;