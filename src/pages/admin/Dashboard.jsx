const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Analytics</h3>
            <p className="text-gray-600">View pickup statistics and performance metrics</p>
          </div>
          
          <div className="card text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2">User Management</h3>
            <p className="text-gray-600">Manage citizens, collectors, and administrators</p>
          </div>
          
          <div className="card text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-xl font-semibold mb-2">Request Management</h3>
            <p className="text-gray-600">Assign and track pickup requests</p>
          </div>
        </div>
        
        <div className="mt-8 card">
          <h2 className="text-xl font-semibold mb-4">Coming Soon</h2>
          <p className="text-gray-600">
            Full admin dashboard functionality with real-time analytics, user management, 
            and request assignment features will be implemented in the next development phase.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;