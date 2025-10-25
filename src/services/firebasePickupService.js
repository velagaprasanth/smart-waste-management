import { realtimeDb } from '../config/firebase';
import { 
  ref, 
  push, 
  set, 
  onValue, 
  update,
  serverTimestamp,
  query,
  orderByChild,
  equalTo 
} from 'firebase/database';

class FirebasePickupService {
  constructor() {
    this.pickupsRef = ref(realtimeDb, 'pickups');
    this.listeners = new Map();
  }

  // Create a new pickup request
  async createPickup(pickupData) {
    try {
      const newPickupRef = push(this.pickupsRef);
      const pickup = {
        ...pickupData,
        id: newPickupRef.key,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        points: this.calculatePoints(pickupData.wasteType)
      };
      
      await set(newPickupRef, pickup);
      console.log('✅ Pickup created in Firebase:', pickup.id);
      return { ...pickup, id: newPickupRef.key };
    } catch (error) {
      console.error('❌ Error creating pickup in Firebase:', error);
      throw new Error(`Failed to create pickup: ${error.message}`);
    }
  }

  // Listen to all pickups with real-time updates
  onPickupsUpdate(callback) {
    const unsubscribe = onValue(this.pickupsRef, (snapshot) => {
      const pickups = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          pickups.push({
            id: child.key,
            ...child.val()
          });
        });
      }
      // Sort by creation date (newest first)
      pickups.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      callback(pickups);
    }, (error) => {
      console.error('❌ Error listening to pickups:', error);
      callback([]);
    });

    return unsubscribe;
  }

  // Listen to pickups for a specific user
  onUserPickupsUpdate(userEmail, callback) {
    const userPickupsQuery = query(
      this.pickupsRef,
      orderByChild('userEmail'),
      equalTo(userEmail)
    );

    const unsubscribe = onValue(userPickupsQuery, (snapshot) => {
      const pickups = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          pickups.push({
            id: child.key,
            ...child.val()
          });
        });
      }
      // Sort by creation date (newest first)
      pickups.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      callback(pickups);
    }, (error) => {
      console.error('❌ Error listening to user pickups:', error);
      callback([]);
    });

    return unsubscribe;
  }

  // Listen to pickups for a specific collector
  onCollectorPickupsUpdate(collectorEmail, callback) {
    const collectorPickupsQuery = query(
      this.pickupsRef,
      orderByChild('collectorEmail'),
      equalTo(collectorEmail)
    );

    const unsubscribe = onValue(collectorPickupsQuery, (snapshot) => {
      const pickups = [];
      if (snapshot.exists()) {
        snapshot.forEach((child) => {
          pickups.push({
            id: child.key,
            ...child.val()
          });
        });
      }
      // Sort by creation date (newest first)
      pickups.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      callback(pickups);
    }, (error) => {
      console.error('❌ Error listening to collector pickups:', error);
      callback([]);
    });

    return unsubscribe;
  }

  // Assign pickup to collector
  async assignPickup(pickupId, collectorEmail, collectorName) {
    try {
      const pickupRef = ref(realtimeDb, `pickups/${pickupId}`);
      const updates = {
        status: 'assigned',
        collectorEmail,
        collectorName: collectorName || collectorEmail.split('@')[0],
        assignedAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      await update(pickupRef, updates);
      console.log('✅ Pickup assigned in Firebase:', pickupId);
      return true;
    } catch (error) {
      console.error('❌ Error assigning pickup in Firebase:', error);
      throw new Error(`Failed to assign pickup: ${error.message}`);
    }
  }

  // Update pickup status
  async updatePickupStatus(pickupId, status, collectorEmail = null) {
    try {
      const pickupRef = ref(realtimeDb, `pickups/${pickupId}`);
      const updates = {
        status,
        updatedAt: serverTimestamp()
      };

      if (status === 'completed') {
        updates.completedAt = serverTimestamp();
      } else if (status === 'in-progress') {
        updates.startedAt = serverTimestamp();
      }

      if (collectorEmail) {
        updates.collectorEmail = collectorEmail;
      }
      
      await update(pickupRef, updates);
      console.log('✅ Pickup status updated in Firebase:', pickupId, status);
      return true;
    } catch (error) {
      console.error('❌ Error updating pickup status in Firebase:', error);
      throw new Error(`Failed to update pickup status: ${error.message}`);
    }
  }

  // Get all pickups (one-time fetch)
  async getAllPickups() {
    try {
      return new Promise((resolve, reject) => {
        onValue(this.pickupsRef, (snapshot) => {
          const pickups = [];
          if (snapshot.exists()) {
            snapshot.forEach((child) => {
              pickups.push({
                id: child.key,
                ...child.val()
              });
            });
          }
          // Sort by creation date (newest first)
          pickups.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          resolve(pickups);
        }, reject, { onlyOnce: true });
      });
    } catch (error) {
      console.error('❌ Error fetching pickups from Firebase:', error);
      throw new Error(`Failed to fetch pickups: ${error.message}`);
    }
  }

  // Helper method to calculate points based on waste type
  calculatePoints(wasteType) {
    const pointsMap = {
      'Plastic': 10,
      'Paper': 8,
      'E-waste': 25,
      'Organic': 5,
      'Metal': 15,
      'Glass': 12
    };
    return pointsMap[wasteType] || 10;
  }

  // Clean up listeners
  removeListener(unsubscribe) {
    if (typeof unsubscribe === 'function') {
      unsubscribe();
    }
  }
}

// Create singleton instance
const firebasePickupService = new FirebasePickupService();

export default firebasePickupService;