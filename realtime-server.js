import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// In-memory data store (replace with database in production)
let pickups = [];
let users = {};
let nextId = 1;

// Helper functions
function calculatePoints(wasteType) {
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

function broadcastUpdate() {
  io.emit('data_update', {
    pickups,
    timestamp: new Date().toISOString()
  });
}

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Send current data to newly connected user
  socket.emit('data_update', {
    pickups,
    timestamp: new Date().toISOString()
  });

  // Handle pickup creation
  socket.on('create_pickup', (data) => {
    const pickup = {
      ...data,
      id: nextId++,
      status: 'pending',
      createdAt: new Date().toISOString(),
      points: calculatePoints(data.wasteType)
    };
    
    pickups.push(pickup);
    console.log('📦 New pickup created:', pickup.wasteType, 'by', pickup.userName);
    
    // Broadcast to all connected clients
    broadcastUpdate();
    socket.emit('pickup_created', { success: true, pickup });
  });

  // Handle pickup acceptance
  socket.on('accept_pickup', (data) => {
    const { pickupId, collectorId, collectorName } = data;
    const pickup = pickups.find(p => p.id === pickupId);
    
    if (pickup && pickup.status === 'pending') {
      pickup.status = 'assigned';
      pickup.collectorId = collectorId;
      pickup.collectorName = collectorName;
      pickup.acceptedAt = new Date().toISOString();
      
      console.log('✅ Pickup accepted:', pickup.wasteType, 'by', collectorName);
      
      broadcastUpdate();
      socket.emit('pickup_accepted', { success: true, pickup });
    } else {
      socket.emit('pickup_accepted', { success: false, message: 'Pickup no longer available' });
    }
  });

  // Handle pickup completion
  socket.on('complete_pickup', (data) => {
    const { pickupId, collectorId } = data;
    const pickup = pickups.find(p => p.id === pickupId);
    
    if (pickup && pickup.collectorId === collectorId && pickup.status === 'assigned') {
      pickup.status = 'completed';
      pickup.completedAt = new Date().toISOString();
      
      // Award points to user
      if (!users[pickup.userId]) {
        users[pickup.userId] = { points: 0 };
      }
      users[pickup.userId].points += pickup.points;
      
      console.log('🎉 Pickup completed:', pickup.wasteType, 'Points awarded:', pickup.points);
      
      broadcastUpdate();
      socket.emit('pickup_completed', { success: true, pickup, userPoints: users[pickup.userId].points });
    } else {
      socket.emit('pickup_completed', { success: false, message: 'Cannot complete pickup' });
    }
  });

  // Handle getting user points
  socket.on('get_user_points', (userId) => {
    const points = users[userId]?.points || 0;
    socket.emit('user_points', { userId, points });
  });

  // Handle getting all pickups
  socket.on('get_pickups', () => {
    socket.emit('pickups_list', pickups);
  });

  // Handle pickup assignment
  socket.on('assign_pickup', (data) => {
    const { pickupId, collectorEmail } = data;
    const pickup = pickups.find(p => p.id === pickupId);
    
    if (pickup && pickup.status === 'pending') {
      pickup.status = 'assigned';
      pickup.collectorEmail = collectorEmail;
      pickup.assignedAt = new Date().toISOString();
      
      console.log('✅ Pickup assigned:', pickup.wasteType, 'to', collectorEmail);
      
      broadcastUpdate();
      socket.emit('pickup_assigned', { success: true, pickup });
    } else {
      socket.emit('pickup_assigned', { success: false, message: 'Pickup no longer available' });
    }
  });

  // Handle status updates
  socket.on('update_status', (data) => {
    const { pickupId, status } = data;
    const pickup = pickups.find(p => p.id === pickupId);
    
    if (pickup) {
      const oldStatus = pickup.status;
      pickup.status = status;
      pickup.lastUpdated = new Date().toISOString();
      
      // If completing, award points
      if (status === 'completed' && oldStatus !== 'completed') {
        if (!users[pickup.userId]) {
          users[pickup.userId] = { points: 0 };
        }
        users[pickup.userId].points += pickup.points;
        console.log('🎉 Pickup completed:', pickup.wasteType, 'Points awarded:', pickup.points);
      }
      
      console.log('📝 Status updated:', pickup.wasteType, 'from', oldStatus, 'to', status);
      
      broadcastUpdate();
      socket.emit('status_updated', { success: true, pickup });
    } else {
      socket.emit('status_updated', { success: false, message: 'Pickup not found' });
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// REST endpoints for fallback
app.get('/api/pickups', (req, res) => {
  res.json({ pickups });
});

app.get('/api/pickups/available', (req, res) => {
  const available = pickups.filter(p => p.status === 'pending');
  res.json({ pickups: available });
});

app.get('/api/pickups/user/:userId', (req, res) => {
  const userPickups = pickups.filter(p => p.userId === req.params.userId);
  res.json({ pickups: userPickups });
});

app.get('/api/pickups/collector/:collectorId', (req, res) => {
  const collectorPickups = pickups.filter(p => p.collectorId === req.params.collectorId);
  res.json({ pickups: collectorPickups });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Real-time server running on port ${PORT}`);
  console.log(`🌐 WebSocket server ready for real-time updates`);
});