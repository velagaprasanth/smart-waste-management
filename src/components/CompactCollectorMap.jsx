import React from 'react';
import CollectorMap from './CollectorMap';

const CompactCollectorMap = ({ selectedCity = 'all', height = '300px', title = '🗺️ Nearby Collectors' }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '1rem',
      padding: '1.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      border: '1px solid #e5e7eb',
      marginBottom: '2rem'
    }}>
      <h3 style={{ 
        fontSize: '1.25rem', 
        fontWeight: 'bold', 
        color: '#111827',
        margin: '0 0 1rem 0',
        textAlign: 'center'
      }}>
        {title}
      </h3>
      
      <div style={{ height: height, overflow: 'hidden', borderRadius: '0.5rem' }}>
        <CollectorMap 
          selectedCity={selectedCity} 
          onCollectorSelect={(collector) => {
            alert(`Contact ${collector.name}\nPhone: ${collector.phone}\nCity: ${collector.city}\nSpecialties: ${collector.specialties.join(', ')}\nRating: ${collector.rating}/5`);
          }}
        />
      </div>
    </div>
  );
};

export default CompactCollectorMap;