import { useState, useRef } from 'react';
import { firebasePickupService } from '../api/firebase-services';
import { testFirebaseConnection, createSimplePickup } from '../utils/firebase-test';
import { useAuth } from '../contexts/AuthContext';

function TestDataCreator() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();
  const abortControllerRef = useRef(null);

  const cancelOperation = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setLoading(false);
    setMessage('❌ Operation cancelled by user');
  };

  const createTestPickup = async () => {
    if (!user) {
      setMessage('Please log in first!');
      return;
    }

    setLoading(true);
    setMessage('🔄 Creating test pickup request...');

    try {
      // Add timeout to prevent hanging
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timed out after 10 seconds')), 10000)
      );

      const testPickupData = {
        userId: user.uid,
        userName: user.displayName || user.email,
        userPhone: '+1-555-0123',
        wasteType: 'Plastic',
        address: '123 Green Street, Eco City, EC 12345',
        preferredDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow
        description: 'Large collection of plastic bottles and containers from household',
        urgency: 'medium'
      };

      console.log('🔥 Starting Firebase operation...');
      
      const result = await Promise.race([
        firebasePickupService.createPickup(testPickupData),
        timeoutPromise
      ]);
      
      console.log('✅ Test pickup created:', result);
      setMessage('✅ Test pickup request created successfully! Check the collector dashboard - it should update automatically.');
      
      // Give user immediate feedback
      setTimeout(() => {
        setMessage('✅ Data saved to Firebase! Open collector dashboard in a new tab to see real-time updates.');
      }, 1000);
    } catch (error) {
      console.error('❌ Error creating test pickup:', error);
      if (error.message.includes('timed out')) {
        setMessage('❌ Request timed out. Check your internet connection and Firebase setup.');
      } else {
        setMessage(`❌ Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const createMultipleTestPickups = async () => {
    if (!user) {
      setMessage('Please log in first!');
      return;
    }

    setLoading(true);
    setMessage('🔄 Creating multiple test pickups...');

    const testPickups = [
      {
        userId: user.uid,
        userName: user.displayName || user.email,
        userPhone: '+1-555-0123',
        wasteType: 'Plastic',
        address: '123 Green Street, Eco City, EC 12345',
        preferredDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        description: 'Plastic bottles and containers',
        urgency: 'medium'
      },
      {
        userId: user.uid,
        userName: user.displayName || user.email,
        userPhone: '+1-555-0456',
        wasteType: 'Paper',
        address: '456 Recycle Avenue, Green Town, GT 67890',
        preferredDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        description: 'Old newspapers and cardboard boxes',
        urgency: 'low'
      },
      {
        userId: user.uid,
        userName: user.displayName || user.email,
        userPhone: '+1-555-0789',
        wasteType: 'E-waste',
        address: '789 Tech Street, Digital City, DC 11111',
        preferredDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        description: 'Old laptop and phone batteries',
        urgency: 'high'
      }
    ];

    try {
      for (let i = 0; i < testPickups.length; i++) {
        setMessage(`🔄 Creating pickup ${i + 1}/${testPickups.length}: ${testPickups[i].wasteType}...`);
        await firebasePickupService.createPickup(testPickups[i]);
        console.log(`✅ Created pickup ${i + 1}:`, testPickups[i].wasteType);
        
        // Small delay and progress update
        if (i < testPickups.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 300));
        }
      }
      
      setMessage('✅ All 3 test pickup requests created successfully! The collector dashboard will update automatically.');
      
      // Final success message
      setTimeout(() => {
        setMessage('🎯 Data is now in Firebase! Open collector dashboard to see all pickup requests available for collection.');
      }, 1500);
    } catch (error) {
      console.error('❌ Error creating test pickups:', error);
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      backgroundColor: '#f8fafc',
      padding: '1.5rem',
      borderRadius: '0.5rem',
      border: '1px solid #e2e8f0',
      margin: '1rem 0'
    }}>
      <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>🧪 Test Data Creator</h3>
      <p style={{ marginBottom: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
        Create test pickup requests to see how the collector dashboard works with real Firebase data.
      </p>
      
      {message && (
        <div style={{
          padding: '0.75rem',
          marginBottom: '1rem',
          backgroundColor: message.includes('✅') ? '#f0fdf4' : '#fef2f2',
          color: message.includes('✅') ? '#166534' : '#dc2626',
          borderRadius: '0.375rem',
          fontSize: '0.875rem'
        }}>
          {message}
        </div>
      )}
      
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          onClick={createTestPickup}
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
          {loading ? 'Creating...' : 'Create 1 Test Pickup'}
        </button>
        
        {loading && (
          <button
            onClick={cancelOperation}
            style={{
              backgroundColor: '#dc2626',
              color: 'white',
              padding: '0.5rem 1rem',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            Cancel
          </button>
        )}
        
        <button
          onClick={createMultipleTestPickups}
          disabled={loading}
          style={{
            backgroundColor: loading ? '#9ca3af' : '#16a34a',
            color: 'white',
            padding: '0.5rem 1rem',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '0.875rem'
          }}
        >
          {loading ? 'Creating...' : 'Create 3 Test Pickups'}
        </button>
        
        <button
          onClick={async () => {
            setMessage('🔄 Testing Firebase connection...');
            try {
              const result = await testFirebaseConnection();
              if (result.success) {
                setMessage('✅ Firebase connection working! Ready to create test data.');
              } else {
                setMessage(`❌ Firebase connection failed: ${result.error}`);
              }
            } catch (error) {
              setMessage(`❌ Connection test error: ${error.message}`);
            }
          }}
          style={{
            backgroundColor: '#8b5cf6',
            color: 'white',
            padding: '0.5rem 1rem',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: 'pointer',
            fontSize: '0.875rem'
          }}
        >
          Test Firebase Connection
        </button>
        
        <button
          onClick={async () => {
            if (!user) {
              setMessage('Please log in first!');
              return;
            }
            
            setLoading(true);
            setMessage('� Creating simple test pickup...');
            
            try {
              const simpleData = {
                userId: user.uid,
                userName: user.displayName || user.email,
                userPhone: '+1-555-FAST',
                wasteType: 'Paper',
                address: '456 Quick Street, Fast City, FC 99999',
                preferredDate: new Date().toISOString().split('T')[0],
                description: 'Quick test pickup',
                urgency: 'low'
              };
              
              const result = await createSimplePickup(simpleData);
              setMessage('✅ Simple pickup created! This uses direct Firebase calls.');
              console.log('✅ Simple pickup result:', result);
            } catch (error) {
              setMessage(`❌ Simple pickup failed: ${error.message}`);
            } finally {
              setLoading(false);
            }
          }}
          disabled={loading}
          style={{
            backgroundColor: loading ? '#9ca3af' : '#f59e0b',
            color: 'white',
            padding: '0.5rem 1rem',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '0.875rem'
          }}
        >
          Quick Test (Direct Firebase)
        </button>
      </div>
    </div>
  );
}

export default TestDataCreator;