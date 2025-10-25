import React, { useState, useEffect, useRef } from 'react';
import { Wrapper } from '@googlemaps/react-wrapper';

// Google Maps API Key - from environment variables
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBRdCgtrHcEWDeT88BaZTZY6nt4tvbGRys';

// Sample collector data with Indian city coordinates
const sampleCollectors = [
  {
    id: 1,
    name: "Mumbai Waste Solutions",
    city: "Mumbai",
    lat: 19.0760,
    lng: 72.8777,
    phone: "+91 98765 43210",
    specialties: ["Plastic", "Paper", "Electronics"],
    rating: 4.8,
    available: true
  },
  {
    id: 2,
    name: "Delhi Green Collectors",
    city: "Delhi", 
    lat: 28.6139,
    lng: 77.2090,
    phone: "+91 98765 43211",
    specialties: ["Metal", "Glass", "Organic"],
    rating: 4.6,
    available: true
  },
  {
    id: 3,
    name: "Bangalore Eco Services",
    city: "Bangalore",
    lat: 12.9716,
    lng: 77.5946,
    phone: "+91 98765 43212",
    specialties: ["Electronics", "Plastic", "Paper"],
    rating: 4.9,
    available: false
  },
  {
    id: 4,
    name: "Chennai Recycling Hub",
    city: "Chennai",
    lat: 13.0827,
    lng: 80.2707,
    phone: "+91 98765 43213",
    specialties: ["All Types"],
    rating: 4.7,
    available: true
  },
  {
    id: 5,
    name: "Hyderabad Waste Management",
    city: "Hyderabad",
    lat: 17.3850,
    lng: 78.4867,
    phone: "+91 98765 43214",
    specialties: ["Organic", "Plastic", "Metal"],
    rating: 4.5,
    available: true
  },
  {
    id: 6,
    name: "Pune Green Solutions",
    city: "Pune",
    lat: 18.5204,
    lng: 73.8567,
    phone: "+91 98765 43215",
    specialties: ["Paper", "Cardboard", "Glass"],
    rating: 4.8,
    available: true
  },
  {
    id: 7,
    name: "Kolkata Recyclers",
    city: "Kolkata",
    lat: 22.5726,
    lng: 88.3639,
    phone: "+91 98765 43216",
    specialties: ["Metal", "Electronics", "Plastic"],
    rating: 4.4,
    available: true
  },
  {
    id: 8,
    name: "Ahmedabad Waste Collectors",
    city: "Ahmedabad",
    lat: 23.0225,
    lng: 72.5714,
    phone: "+91 98765 43217",
    specialties: ["Textile", "Paper", "Plastic"],
    rating: 4.6,
    available: false
  },
  {
    id: 9,
    name: "Jaipur Eco Warriors",
    city: "Jaipur",
    lat: 26.9124,
    lng: 75.7873,
    phone: "+91 98765 43218",
    specialties: ["Organic", "Glass", "Metal"],
    rating: 4.7,
    available: true
  },
  {
    id: 10,
    name: "Surat Green Team",
    city: "Surat",
    lat: 21.1702,
    lng: 72.8311,
    phone: "+91 98765 43219",
    specialties: ["Plastic", "Paper", "Electronics"],
    rating: 4.5,
    available: true
  },
  {
    id: 11,
    name: "Mumbai Central Collectors",
    city: "Mumbai",
    lat: 19.0330,
    lng: 72.8570,
    phone: "+91 98765 43220",
    specialties: ["All Types"],
    rating: 4.6,
    available: true
  },
  {
    id: 12,
    name: "Delhi South Waste Hub",
    city: "Delhi",
    lat: 28.5355,
    lng: 77.3910,
    phone: "+91 98765 43221",
    specialties: ["Organic", "Plastic"],
    rating: 4.3,
    available: false
  }
];

// Indian city coordinates
const cityCoordinates = {
  "Mumbai": { lat: 19.0760, lng: 72.8777 },
  "Delhi": { lat: 28.6139, lng: 77.2090 },
  "Bangalore": { lat: 12.9716, lng: 77.5946 },
  "Hyderabad": { lat: 17.3850, lng: 78.4867 },
  "Chennai": { lat: 13.0827, lng: 80.2707 },
  "Kolkata": { lat: 22.5726, lng: 88.3639 },
  "Pune": { lat: 18.5204, lng: 73.8567 },
  "Ahmedabad": { lat: 23.0225, lng: 72.5714 },
  "Jaipur": { lat: 26.9124, lng: 75.7873 },
  "Surat": { lat: 21.1702, lng: 72.8311 }
};

const MapComponent = ({ center, collectors, onCollectorSelect, height = '400px' }) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    if (mapRef.current && !map) {
      const newMap = new window.google.maps.Map(mapRef.current, {
        center: center,
        zoom: 12,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ]
      });
      setMap(newMap);
    }
  }, [center, map]);

  useEffect(() => {
    if (map && collectors) {
      // Clear existing markers
      markers.forEach(marker => marker.setMap(null));
      
      const newMarkers = collectors.map(collector => {
        const marker = new window.google.maps.Marker({
          position: { lat: collector.lat, lng: collector.lng },
          map: map,
          title: collector.name,
          icon: {
            url: collector.available 
              ? 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="14" fill="#10b981" stroke="white" stroke-width="2"/>
                  <text x="16" y="21" text-anchor="middle" fill="white" font-size="16">🚛</text>
                </svg>
              `)
              : 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="14" fill="#ef4444" stroke="white" stroke-width="2"/>
                  <text x="16" y="21" text-anchor="middle" fill="white" font-size="16">🚛</text>
                </svg>
              `),
            scaledSize: new window.google.maps.Size(32, 32)
          }
        });

        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 1rem; max-width: 250px;">
              <h3 style="margin: 0 0 0.5rem 0; color: #111827; font-size: 1rem;">${collector.name}</h3>
              <div style="margin-bottom: 0.5rem;">
                <span style="color: #6b7280; font-size: 0.875rem;">📍 ${collector.city}</span>
              </div>
              <div style="margin-bottom: 0.5rem;">
                <span style="color: #6b7280; font-size: 0.875rem;">📞 ${collector.phone}</span>
              </div>
              <div style="margin-bottom: 0.5rem;">
                <span style="color: #6b7280; font-size: 0.875rem;">⭐ ${collector.rating}/5</span>
              </div>
              <div style="margin-bottom: 0.5rem;">
                <span style="color: #6b7280; font-size: 0.875rem;">♻️ ${collector.specialties.join(', ')}</span>
              </div>
              <div style="margin-bottom: 1rem;">
                <span style="
                  padding: 0.25rem 0.5rem; 
                  border-radius: 1rem; 
                  font-size: 0.75rem; 
                  font-weight: 600;
                  color: white;
                  background-color: ${collector.available ? '#10b981' : '#ef4444'};
                ">
                  ${collector.available ? '✅ Available' : '❌ Busy'}
                </span>
              </div>
              <button 
                onclick="window.selectCollector('${collector.id}')"
                style="
                  background: linear-gradient(45deg, #10b981, #059669);
                  color: white;
                  border: none;
                  padding: 0.5rem 1rem;
                  border-radius: 0.375rem;
                  cursor: pointer;
                  font-size: 0.875rem;
                  font-weight: 500;
                  width: 100%;
                "
                ${!collector.available ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}
              >
                ${collector.available ? 'Contact Collector' : 'Currently Unavailable'}
              </button>
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
        });

        return marker;
      });

      setMarkers(newMarkers);

      // Set up global function for info window button
      window.selectCollector = (collectorId) => {
        const collector = collectors.find(c => c.id === parseInt(collectorId));
        if (collector && onCollectorSelect) {
          onCollectorSelect(collector);
        }
      };
    }
  }, [map, collectors, onCollectorSelect, markers]);

  return <div ref={mapRef} style={{ width: '100%', height: height, borderRadius: '0.75rem' }} />;
};

const CollectorMap = ({ selectedCity, onCollectorSelect, height = '400px' }) => {
  const [filteredCollectors, setFilteredCollectors] = useState(sampleCollectors);
  const [mapCenter, setMapCenter] = useState(cityCoordinates["Mumbai"]);

  useEffect(() => {
    if (selectedCity && selectedCity !== 'all') {
      const filtered = sampleCollectors.filter(collector => collector.city === selectedCity);
      setFilteredCollectors(filtered);
      
      if (cityCoordinates[selectedCity]) {
        setMapCenter(cityCoordinates[selectedCity]);
      }
    } else {
      setFilteredCollectors(sampleCollectors);
      setMapCenter(cityCoordinates["Mumbai"]);
    }
  }, [selectedCity]);

  const handleCollectorSelect = (collector) => {
    if (onCollectorSelect) {
      onCollectorSelect(collector);
    }
    
    // Show contact info
    alert(`Contact ${collector.name}\nPhone: ${collector.phone}\nSpecialties: ${collector.specialties.join(', ')}\nRating: ${collector.rating}/5`);
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, color: '#111827' }}>🗺️ Nearby Waste Collectors</h3>
        <p style={{ margin: '0.5rem 0', color: '#6b7280' }}>
          Green markers: Available | Red markers: Busy | Click markers for details
        </p>
      </div>
      
      <Wrapper apiKey={GOOGLE_MAPS_API_KEY}>
        <MapComponent 
          center={mapCenter} 
          collectors={filteredCollectors}
          onCollectorSelect={handleCollectorSelect}
          height={height}
        />
      </Wrapper>
      
      {/* Collector Stats */}
      <div style={{
        marginTop: '1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '1rem'
      }}>
        <div style={{ backgroundColor: '#f0fdf4', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>
            {filteredCollectors.filter(c => c.available).length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Available Now</div>
        </div>
        <div style={{ backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb' }}>
            {filteredCollectors.length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Total Collectors</div>
        </div>
        <div style={{ backgroundColor: '#fef3c7', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#d97706' }}>
            {(filteredCollectors.reduce((sum, c) => sum + c.rating, 0) / filteredCollectors.length).toFixed(1)}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Avg Rating</div>
        </div>
      </div>
    </div>
  );
};

export default CollectorMap;