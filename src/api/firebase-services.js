import { ref, push, set, get, update, onValue, off, query, orderByChild, equalTo } from 'firebase/database';
import { realtimeDb } from '../config/firebase';

// Firebase Realtime Database Services
export class FirebasePickupService {
  
  // Create a new pickup request
  async createPickup(pickupData) {
    try {
      const pickupsRef = ref(realtimeDb, 'pickups');
      const newPickupRef = push(pickupsRef);
      
      const pickupWithId = {
        ...pickupData,
        id: newPickupRef.key,
        status: 'pending',
        createdAt: new Date().toISOString(),
        points: this.calculatePoints(pickupData.wasteType)
      };
      
      await set(newPickupRef, pickupWithId);
      return { pickup: pickupWithId };
    } catch (error) {
      console.error('Error creating pickup:', error);
      throw error;
    }
  }

  // Get all pickup requests for a user
  async getUserPickups(userId) {
    try {
      const pickupsRef = ref(realtimeDb, 'pickups');
      const userPickupsQuery = query(pickupsRef, orderByChild('userId'), equalTo(userId));
      
      const snapshot = await get(userPickupsQuery);
      const pickups = [];
      
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          pickups.push(childSnapshot.val());
        });
      }
      
      return { pickups };
    } catch (error) {
      console.error('Error fetching user pickups:', error);
      throw error;
    }
  }

  // Get available pickup requests (for collectors)
  async getAvailablePickups() {
    try {
      const pickupsRef = ref(realtimeDb, 'pickups');
      const availableQuery = query(pickupsRef, orderByChild('status'), equalTo('pending'));
      
      const snapshot = await get(availableQuery);
      const pickups = [];
      
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          pickups.push(childSnapshot.val());
        });
      }
      
      return { pickups };
    } catch (error) {
      console.error('Error fetching available pickups:', error);
      throw error;
    }
  }

  // Get assigned pickup requests for a collector
  async getAssignedPickups(collectorId) {
    try {
      const pickupsRef = ref(realtimeDb, 'pickups');
      const assignedQuery = query(pickupsRef, orderByChild('collectorId'), equalTo(collectorId));
      
      const snapshot = await get(assignedQuery);
      const pickups = [];
      
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          const pickup = childSnapshot.val();
          if (pickup.status === 'assigned' || pickup.status === 'completed') {
            pickups.push(pickup);
          }
        });
      }
      
      return { pickups };
    } catch (error) {
      console.error('Error fetching assigned pickups:', error);
      throw error;
    }
  }

  // Accept a pickup request (for collectors)
  async acceptPickup(pickupId, collectorId) {
    try {
      const pickupRef = ref(realtimeDb, `pickups/${pickupId}`);
      
      // First check if pickup is still available
      const snapshot = await get(pickupRef);
      if (!snapshot.exists()) {
        throw new Error('Pickup request not found');
      }
      
      const pickup = snapshot.val();
      if (pickup.status !== 'pending') {
        throw new Error('Pickup request is no longer available');
      }
      
      // Update pickup with collector assignment
      await update(pickupRef, {
        status: 'assigned',
        collectorId: collectorId,
        acceptedAt: new Date().toISOString()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error accepting pickup:', error);
      throw error;
    }
  }

  // Complete a pickup request
  async completePickup(pickupId, collectorId) {
    try {
      const pickupRef = ref(realtimeDb, `pickups/${pickupId}`);
      
      // Verify the pickup belongs to this collector
      const snapshot = await get(pickupRef);
      if (!snapshot.exists()) {
        throw new Error('Pickup request not found');
      }
      
      const pickup = snapshot.val();
      if (pickup.collectorId !== collectorId) {
        throw new Error('You are not assigned to this pickup');
      }
      
      if (pickup.status !== 'assigned') {
        throw new Error('Pickup is not in assigned status');
      }
      
      // Update pickup as completed
      await update(pickupRef, {
        status: 'completed',
        completedAt: new Date().toISOString()
      });
      
      // Award points to user
      await this.awardPoints(pickup.userId, pickup.points);
      
      return { success: true };
    } catch (error) {
      console.error('Error completing pickup:', error);
      throw error;
    }
  }

  // Award points to user
  async awardPoints(userId, points) {
    try {
      const userRef = ref(realtimeDb, `users/${userId}`);
      const snapshot = await get(userRef);
      
      if (snapshot.exists()) {
        const user = snapshot.val();
        const newPoints = (user.points || 0) + points;
        await update(userRef, { points: newPoints });
      }
    } catch (error) {
      console.error('Error awarding points:', error);
    }
  }

  // Listen to real-time updates for pickup requests
  subscribeToPickups(callback) {
    const pickupsRef = ref(realtimeDb, 'pickups');
    onValue(pickupsRef, callback);
    
    // Return unsubscribe function
    return () => off(pickupsRef, 'value', callback);
  }

  // Listen to real-time updates for available pickups
  subscribeToAvailablePickups(callback) {
    const pickupsRef = ref(realtimeDb, 'pickups');
    const availableQuery = query(pickupsRef, orderByChild('status'), equalTo('pending'));
    onValue(availableQuery, callback);
    
    return () => off(availableQuery, 'value', callback);
  }

  // Calculate points based on waste type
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
}

// Export singleton instance
export const firebasePickupService = new FirebasePickupService();