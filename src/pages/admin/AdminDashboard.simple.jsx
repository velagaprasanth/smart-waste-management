import { useState, useEffect } from 'react';
import { pickupService, userService, rewardsService } from '../../api/services';

function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Data states
  const [dashboardStats, setDashboardStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0,
    activeCollectors: 0,
    totalUsers: 0,
    totalRewards: 0
  });

  // Fetch real data
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch all pickup requests
      const pickupsResponse = await pickupService.getAll();
      const allPickups = pickupsResponse.pickups || [];
      
      const totalRequests = allPickups.length;
      const pendingRequests = allPickups.filter(p => p.status === 'pending').length;
      const completedRequests = allPickups.filter(p => p.status === 'completed').length;

      // Fetch users data
      const usersResponse = await userService.getAll();
      const allUsers = usersResponse.users || [];
      
      const totalUsers = allUsers.length;
      const activeCollectors = allUsers.filter(u => u.role === 'collector').length;

      // Fetch rewards data
      const rewardsResponse = await rewardsService.getAll();
      const allRewards = rewardsResponse.rewards || [];
      const totalRewards = allRewards.length;

      setDashboardStats({
        totalRequests,
        pendingRequests,
        completedRequests,
        activeCollectors,
        totalUsers,
        totalRewards
      });

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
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
          <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>Loading admin dashboard...</p>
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
              onClick={fetchDashboardData}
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
            Admin Dashboard
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>
            Manage the Smart Waste Management Platform
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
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
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{dashboardStats.totalRequests}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Total Requests</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{dashboardStats.pendingRequests}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Pending Requests</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{dashboardStats.completedRequests}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Completed</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{dashboardStats.activeCollectors}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Active Collectors</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{dashboardStats.totalUsers}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Total Users</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{dashboardStats.totalRewards}</div>
            <div style={{ marginTop: '0.5rem', opacity: '0.9' }}>Reward Points</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ 
          background: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
            Quick Actions
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1rem'
          }}>
            <button style={{
              padding: '1rem',
              background: '#3b82f6',
              color: 'white',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}>
              View All Requests
            </button>
            <button style={{
              padding: '1rem',
              background: '#16a34a',
              color: 'white',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}>
              Manage Collectors
            </button>
            <button style={{
              padding: '1rem',
              background: '#7c3aed',
              color: 'white',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}>
              User Management
            </button>
            <button style={{
              padding: '1rem',
              background: '#dc2626',
              color: 'white',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}>
              Generate Reports
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ 
          background: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
            Recent Activity
          </h2>
          <div style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
            <img src="https://img.icons8.com/color/96/activity-feed.png" alt="Activity" style={{width: '64px', height: '64px', margin: '0 auto 1rem'}} />
            <p>Connect to the backend API to view real-time activity data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;