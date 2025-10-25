const CollectorDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Collector Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-semibold mb-2">Assigned Pickups</h3>
            <p className="text-gray-600">View and manage your assigned collection tasks</p>
          </div>
          
          <div className="card text-center">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-xl font-semibold mb-2">Route Planning</h3>
            <p className="text-gray-600">Optimize your collection routes and navigation</p>
          </div>
          
          <div className="card text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-semibold mb-2">Mark Complete</h3>
            <p className="text-gray-600">Update pickup status and upload proof</p>
          </div>
        </div>
        
        <div className="mt-8 card">
          <h2 className="text-xl font-semibold mb-4">Coming Soon</h2>
          <p className="text-gray-600">
            Full collector dashboard with task assignment, GPS routing, photo uploads, 
            and real-time status updates will be implemented in the next development phase.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CollectorDashboard;