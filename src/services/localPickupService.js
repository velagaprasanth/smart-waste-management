// Simple local storage service as fallback for Firebase
class LocalPickupService {
  constructor() {
    this.storageKey = 'smart-waste-pickups';
    this.listeners = [];
  }

  // Get all pickups from localStorage
  getPickups() {
    try {
      const pickups = localStorage.getItem(this.storageKey);
      return pickups ? JSON.parse(pickups) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  }

  // Save pickups to localStorage
  savePickups(pickups) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(pickups));
      this.notifyListeners(pickups);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  // Create a new pickup
  async createPickup(pickupData) {
    try {
      const pickups = this.getPickups();
      const newPickup = {
        ...pickupData,
        id: Date.now().toString(), // Simple ID generation
        status: 'pending',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        points: this.calculatePoints(pickupData.wasteType)
      };
      
      pickups.unshift(newPickup); // Add to beginning
      this.savePickups(pickups);
      
      console.log('✅ Pickup created locally:', newPickup.id);
      return newPickup;
    } catch (error) {
      console.error('❌ Error creating pickup locally:', error);
      throw new Error(`Failed to create pickup: ${error.message}`);
    }
  }

  // Listen for updates (simulate real-time with polling)
  onPickupsUpdate(callback) {
    this.listeners.push(callback);
    
    // Initial call
    callback(this.getPickups());
    
    // Poll for changes every 2 seconds
    const interval = setInterval(() => {
      callback(this.getPickups());
    }, 2000);
    
    // Return cleanup function
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
      clearInterval(interval);
    };
  }

  // Listen for user-specific pickups
  onUserPickupsUpdate(userEmail, callback) {
    const unsubscribe = this.onPickupsUpdate((allPickups) => {
      const userPickups = allPickups.filter(pickup => pickup.userEmail === userEmail);
      callback(userPickups);
    });
    return unsubscribe;
  }

  // Assign pickup to collector
  async assignPickup(pickupId, collectorEmail, collectorName) {
    try {
      const pickups = this.getPickups();
      const pickup = pickups.find(p => p.id === pickupId);
      
      if (pickup && pickup.status === 'pending') {
        pickup.status = 'assigned';
        pickup.collectorEmail = collectorEmail;
        pickup.collectorName = collectorName || collectorEmail.split('@')[0];
        pickup.assignedAt = Date.now();
        pickup.updatedAt = Date.now();
        
        this.savePickups(pickups);
        console.log('✅ Pickup assigned locally:', pickupId);
        return true;
      } else {
        throw new Error('Pickup not available for assignment');
      }
    } catch (error) {
      console.error('❌ Error assigning pickup locally:', error);
      throw new Error(`Failed to assign pickup: ${error.message}`);
    }
  }

  // Update pickup status
  async updatePickupStatus(pickupId, status, collectorEmail = null) {
    try {
      const pickups = this.getPickups();
      const pickup = pickups.find(p => p.id === pickupId);
      
      if (pickup) {
        pickup.status = status;
        pickup.updatedAt = Date.now();
        
        if (status === 'completed') {
          pickup.completedAt = Date.now();
        } else if (status === 'in-progress') {
          pickup.startedAt = Date.now();
        }
        
        if (collectorEmail) {
          pickup.collectorEmail = collectorEmail;
        }
        
        this.savePickups(pickups);
        console.log('✅ Pickup status updated locally:', pickupId, status);
        return true;
      } else {
        throw new Error('Pickup not found');
      }
    } catch (error) {
      console.error('❌ Error updating pickup status locally:', error);
      throw new Error(`Failed to update pickup status: ${error.message}`);
    }
  }

  // Get all pickups
  async getAllPickups() {
    return this.getPickups();
  }

  // Calculate points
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

  // Notify all listeners
  notifyListeners(pickups) {
    this.listeners.forEach(callback => {
      try {
        callback(pickups);
      } catch (error) {
        console.error('Error in listener callback:', error);
      }
    });
  }

  // Remove listener
  removeListener(unsubscribe) {
    if (typeof unsubscribe === 'function') {
      unsubscribe();
    }
  }
}

// Create singleton instance
const localPickupService = new LocalPickupService();

export default localPickupService;