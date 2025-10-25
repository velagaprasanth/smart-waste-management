import { ref, push, set } from 'firebase/database';
import { realtimeDb } from '../config/firebase';

// Simple test function to check Firebase connectivity
export async function testFirebaseConnection() {
  try {
    console.log('🔥 Testing Firebase connection...');
    
    // Test 1: Check if database reference works
    const testRef = ref(realtimeDb, 'test');
    console.log('✅ Database reference created');
    
    // Test 2: Try to write a simple value
    const testData = {
      timestamp: new Date().toISOString(),
      message: 'Firebase connection test'
    };
    
    console.log('🔄 Attempting to write test data...');
    await set(testRef, testData);
    console.log('✅ Test data written successfully');
    
    return { success: true, message: 'Firebase connection working!' };
  } catch (error) {
    console.error('❌ Firebase connection test failed:', error);
    return { success: false, error: error.message };
  }
}

// Simplified pickup creation for testing
export async function createSimplePickup(pickupData) {
  try {
    console.log('🔥 Creating simple pickup...', pickupData);
    
    const pickupsRef = ref(realtimeDb, 'pickups');
    const newPickupRef = push(pickupsRef);
    
    const pickupWithId = {
      ...pickupData,
      id: newPickupRef.key,
      status: 'pending',
      createdAt: new Date().toISOString(),
      points: 10 // Simple fixed points
    };
    
    console.log('🔄 Writing pickup data...');
    await set(newPickupRef, pickupWithId);
    console.log('✅ Pickup created successfully');
    
    return { pickup: pickupWithId };
  } catch (error) {
    console.error('❌ Error creating pickup:', error);
    throw error;
  }
}