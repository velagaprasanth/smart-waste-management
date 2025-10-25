import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { pickupService, rewardsService } from '../../api/services';
import { 
  PlusIcon, 
  MapPinIcon, 
  ClockIcon, 
  CheckCircleIcon,
  StarIcon,
  CameraIcon 
} from '@heroicons/react/24/outline';

const CitizenDashboard = () => {
  const { userProfile, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showPickupForm, setShowPickupForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Real data from API
  const [stats, setStats] = useState({
    totalPickups: 0,
    totalPoints: 0,
    pendingRequests: 0,
    completedPickups: 0
  });

  const [pickupRequests, setPickupRequests] = useState([]);
  const [rewards, setRewards] = useState([]);

  // Fetch data on component mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch pickup requests
      const pickupsResponse = await pickupService.getUserPickups();
      const userPickups = pickupsResponse.pickups || [];
      setPickupRequests(userPickups);

      // Calculate stats from real data
      const totalPickups = userPickups.length;
      const completedPickups = userPickups.filter(p => p.status === 'completed').length;
      const pendingRequests = userPickups.filter(p => p.status === 'pending').length;
      const totalPoints = userPickups
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + (p.points || 0), 0);

      setStats({
        totalPickups,
        totalPoints,
        pendingRequests,
        completedPickups
      });

      // Fetch available rewards
      const rewardsResponse = await rewardsService.getAvailable();
      setRewards(rewardsResponse.rewards || []);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePickupRequest = async (pickupData) => {
    try {
      await pickupService.create(pickupData);
      setShowPickupForm(false);
      // Refresh data
      fetchDashboardData();
    } catch (error) {
      console.error('Error creating pickup request:', error);
      setError('Failed to create pickup request. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (timeString) => {
    return timeString || 'Not specified';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'collected':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <ClockIcon className="w-4 h-4" />;
      case 'collected':
        return <MapPinIcon className="w-4 h-4" />;
      case 'completed':
        return <CheckCircleIcon className="w-4 h-4" />;
      default:
        return <ClockIcon className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" style={{ width: '100vw' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: '100%', width: '100%' }}>
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {userProfile?.name || 'User'}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your waste pickup requests and track your environmental impact.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600">{error}</p>
            <button 
              onClick={fetchDashboardData}
              className="mt-2 text-red-700 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="card text-center">
                <div className="text-3xl font-bold text-primary-600">{stats.totalPickups}</div>
                <div className="text-gray-600 mt-1">Total Pickups</div>
              </div>
              <div className="card text-center">
                <div className="flex items-center justify-center">
                  <StarIcon className="w-6 h-6 text-yellow-500 mr-1" />
                  <span className="text-3xl font-bold text-yellow-600">{stats.totalPoints}</span>
                </div>
                <div className="text-gray-600 mt-1">Reward Points</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-yellow-600">{stats.pendingRequests}</div>
                <div className="text-gray-600 mt-1">Pending Requests</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-green-600">{stats.completedPickups}</div>
                <div className="text-gray-600 mt-1">Completed</div>
              </div>
            </div>
          </>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button
            onClick={() => setShowPickupForm(true)}
            className="btn-primary flex items-center justify-center"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            Request Pickup
          </button>
          <button className="btn-outline flex items-center justify-center">
            <MapPinIcon className="w-5 h-5 mr-2" />
            Find Collection Centers
          </button>
          <button className="btn-outline flex items-center justify-center">
            <CameraIcon className="w-5 h-5 mr-2" />
            Report Issue
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'requests'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pickup Requests
            </button>
            <button
              onClick={() => setActiveTab('rewards')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'rewards'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Rewards
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              {pickupRequests.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-gray-400 text-4xl mb-4">📦</div>
                  <p className="text-gray-500">No pickup requests yet</p>
                  <button
                    onClick={() => setShowPickupForm(true)}
                    className="mt-4 btn-primary"
                  >
                    Create Your First Request
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {pickupRequests.slice(0, 3).map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(request.status)}
                        <div>
                          <div className="font-medium text-gray-900">{request.wasteType || request.type} Collection</div>
                          <div className="text-sm text-gray-500">{request.address}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                        <div className="text-sm text-gray-500 mt-1">{formatDate(request.pickupDate || request.createdAt)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-4">
            {pickupRequests.length === 0 ? (
              <div className="card text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Pickup Requests</h3>
                <p className="text-gray-600 mb-6">
                  Start your waste management journey by creating your first pickup request.
                </p>
                <button
                  onClick={() => setShowPickupForm(true)}
                  className="btn-primary"
                >
                  Request Pickup
                </button>
              </div>
            ) : (
              pickupRequests.map((request) => (
                <div key={request.id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">
                        {(request.wasteType || request.type) === 'Plastic' && '🥤'}
                        {(request.wasteType || request.type) === 'Paper' && '📄'}
                        {(request.wasteType || request.type) === 'E-waste' && '📱'}
                        {(request.wasteType || request.type) === 'Organic' && '🍎'}
                        {!(request.wasteType || request.type) && '♻️'}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {request.wasteType || request.type || 'Waste'} Collection
                        </h3>
                        <p className="text-gray-600">{request.address}</p>
                        <p className="text-sm text-gray-500">
                          {formatDate(request.pickupDate || request.createdAt)} 
                          {request.pickupTime && ` at ${formatTime(request.pickupTime)}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                        <span className="ml-1 capitalize">{request.status}</span>
                      </span>
                      <div className="text-sm text-gray-500 mt-2">
                        +{request.points || 0} points
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'rewards' && (
          <div className="space-y-6">
            <div className="card text-center">
              <div className="text-6xl text-yellow-500 mb-4">🏆</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {stats.totalPoints} Points Earned
              </h3>
              <p className="text-gray-600 mb-6">
                Keep recycling to earn more points and unlock rewards!
              </p>
              {rewards.length === 0 ? (
                <div className="text-gray-500">
                  <p>No rewards available at the moment.</p>
                  <p className="text-sm mt-2">Check back later for exciting rewards!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {rewards.map((reward) => (
                    <div key={reward.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="text-2xl mb-2">🎁</div>
                      <h4 className="font-semibold">{reward.name}</h4>
                      <p className="text-sm text-gray-600">{reward.points} points</p>
                      <button 
                        className={`mt-2 text-sm ${
                          stats.totalPoints >= reward.points
                            ? 'text-primary-600 hover:text-primary-700'
                            : 'text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={stats.totalPoints < reward.points}
                      >
                        {stats.totalPoints >= reward.points 
                          ? 'Redeem' 
                          : `Need ${reward.points - stats.totalPoints} more`
                        }
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Pickup Request Modal */}
        {showPickupForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold mb-4">Request Pickup</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const pickupData = {
                  wasteType: formData.get('wasteType'),
                  address: formData.get('address'),
                  pickupDate: formData.get('pickupDate'),
                  pickupTime: formData.get('pickupTime'),
                  description: formData.get('description')
                };
                handlePickupRequest(pickupData);
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Waste Type
                    </label>
                    <select 
                      name="wasteType" 
                      required 
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option value="">Select waste type</option>
                      <option value="Plastic">Plastic</option>
                      <option value="Paper">Paper</option>
                      <option value="E-waste">E-waste</option>
                      <option value="Organic">Organic</option>
                      <option value="Metal">Metal</option>
                      <option value="Glass">Glass</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Pickup Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      placeholder="Enter your address"
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="pickupDate"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Time
                    </label>
                    <select 
                      name="pickupTime" 
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option value="">Any time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description (Optional)
                    </label>
                    <textarea
                      name="description"
                      rows="3"
                      placeholder="Additional details about the waste..."
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    ></textarea>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    Create Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPickupForm(false)}
                    className="btn-outline flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CitizenDashboard;