import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProfessionalLanding from './pages/ProfessionalLanding';
import CitizenDashboard from './pages/CitizenDashboard';
import CollectorDashboard from './pages/collector/CollectorDashboard';
import Chatbot from './components/Chatbot';
import FloatingMapWidget from './components/FloatingMapWidget';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<ProfessionalLanding />} />
          <Route path="/citizen" element={<CitizenDashboard />} />
          <Route path="/collector" element={<CollectorDashboard />} />
          <Route path="/collector/dashboard" element={<CollectorDashboard />} />
          <Route path="*" element={<ProfessionalLanding />} />
        </Routes>
        <Chatbot />
        <FloatingMapWidget />
      </Router>
    </AuthProvider>
  );
}

export default App;