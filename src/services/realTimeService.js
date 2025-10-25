import { io } from 'socket.io-client';

class RealTimeService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.listeners = new Map();
  }

  connect() {
    if (this.socket) return;

    this.socket = io('http://localhost:3001', {
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      console.log('🔥 Connected to real-time server');
      this.isConnected = true;
      this.notifyListeners('connection_status', { connected: true });
    });

    this.socket.on('disconnect', () => {
      console.log('❌ Disconnected from real-time server');
      this.isConnected = false;
      this.notifyListeners('connection_status', { connected: false });
    });

    this.socket.on('connect_error', (error) => {
      console.error('❌ Connection error:', error);
      this.isConnected = false;
      this.notifyListeners('connection_status', { connected: false, error: error.message });
    });

    this.socket.on('data_update', (data) => {
      console.log('📡 Real-time data update received:', data.timestamp);
      this.notifyListeners('data_update', data);
    });

    this.socket.on('pickup_created', (data) => {
      console.log('✅ Pickup created confirmation:', data);
      this.notifyListeners('pickup_created', data);
    });

    this.socket.on('pickup_accepted', (data) => {
      console.log('✅ Pickup accepted confirmation:', data);
      this.notifyListeners('pickup_accepted', data);
    });

    this.socket.on('pickup_completed', (data) => {
      console.log('✅ Pickup completed confirmation:', data);
      this.notifyListeners('pickup_completed', data);
    });

    this.socket.on('user_points', (data) => {
      this.notifyListeners('user_points', data);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Event listener management
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  notifyListeners(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }

  // Pickup operations
  createPickup(pickupData) {
    return new Promise((resolve, reject) => {
      if (!this.isConnected) {
        reject(new Error('Not connected to server'));
        return;
      }

      const timeout = setTimeout(() => {
        reject(new Error('Request timeout'));
      }, 5000);

      this.socket.once('pickup_created', (response) => {
        clearTimeout(timeout);
        if (response.success) {
          resolve(response.pickup);
        } else {
          reject(new Error(response.message || 'Failed to create pickup'));
        }
      });

      this.socket.emit('create_pickup', pickupData);
    });
  }

  acceptPickup(pickupId, collectorId, collectorName) {
    return new Promise((resolve, reject) => {
      if (!this.isConnected) {
        reject(new Error('Not connected to server'));
        return;
      }

      const timeout = setTimeout(() => {
        reject(new Error('Request timeout'));
      }, 5000);

      this.socket.once('pickup_accepted', (response) => {
        clearTimeout(timeout);
        if (response.success) {
          resolve(response.pickup);
        } else {
          reject(new Error(response.message || 'Failed to accept pickup'));
        }
      });

      this.socket.emit('accept_pickup', { pickupId, collectorId, collectorName });
    });
  }

  completePickup(pickupId, collectorId) {
    return new Promise((resolve, reject) => {
      if (!this.isConnected) {
        reject(new Error('Not connected to server'));
        return;
      }

      const timeout = setTimeout(() => {
        reject(new Error('Request timeout'));
      }, 5000);

      this.socket.once('pickup_completed', (response) => {
        clearTimeout(timeout);
        if (response.success) {
          resolve({ pickup: response.pickup, userPoints: response.userPoints });
        } else {
          reject(new Error(response.message || 'Failed to complete pickup'));
        }
      });

      this.socket.emit('complete_pickup', { pickupId, collectorId });
    });
  }

  getUserPoints(userId) {
    if (this.isConnected) {
      this.socket.emit('get_user_points', userId);
    }
  }
}

// Create singleton instance
const realTimeService = new RealTimeService();

// Export methods for convenience
export const connect = () => realTimeService.connect();
export const disconnect = () => realTimeService.disconnect();
export const on = (event, callback) => realTimeService.on(event, callback);
export const off = (event, callback) => realTimeService.off(event, callback);

// Convenience methods for dashboard compatibility
export const onConnect = (callback) => realTimeService.on('connection_status', (data) => {
  if (data.connected) callback();
});

export const onDisconnect = (callback) => realTimeService.on('connection_status', (data) => {
  if (!data.connected) callback();
});

export const onPickupsUpdate = (callback) => realTimeService.on('data_update', callback);

export const getPickups = async () => {
  return new Promise((resolve, reject) => {
    if (!realTimeService.isConnected) {
      reject(new Error('Not connected to server'));
      return;
    }

    const timeout = setTimeout(() => {
      reject(new Error('Request timeout'));
    }, 5000);

    realTimeService.socket.once('pickups_list', (pickups) => {
      clearTimeout(timeout);
      resolve(pickups);
    });

    realTimeService.socket.emit('get_pickups');
  });
};

export const createPickup = (pickupData) => realTimeService.createPickup(pickupData);

export const assignPickup = async (pickupId, collectorEmail) => {
  return new Promise((resolve, reject) => {
    if (!realTimeService.isConnected) {
      reject(new Error('Not connected to server'));
      return;
    }

    const timeout = setTimeout(() => {
      reject(new Error('Request timeout'));
    }, 5000);

    realTimeService.socket.once('pickup_assigned', (response) => {
      clearTimeout(timeout);
      if (response.success) {
        resolve(response.pickup);
      } else {
        reject(new Error(response.message || 'Failed to assign pickup'));
      }
    });

    realTimeService.socket.emit('assign_pickup', { pickupId, collectorEmail });
  });
};

export const updatePickupStatus = async (pickupId, status) => {
  return new Promise((resolve, reject) => {
    if (!realTimeService.isConnected) {
      reject(new Error('Not connected to server'));
      return;
    }

    const timeout = setTimeout(() => {
      reject(new Error('Request timeout'));
    }, 5000);

    realTimeService.socket.once('status_updated', (response) => {
      clearTimeout(timeout);
      if (response.success) {
        resolve(response.pickup);
      } else {
        reject(new Error(response.message || 'Failed to update status'));
      }
    });

    realTimeService.socket.emit('update_status', { pickupId, status });
  });
};

// Export singleton instance
export { realTimeService };