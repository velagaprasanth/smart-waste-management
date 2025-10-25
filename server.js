import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const app = express();
const PORT = 3001;
const JWT_SECRET = 'smart-waste-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with real database in production)
const users = [];
const pickupRequests = [];
const reports = [];
const rewards = []; // Start with empty rewards - admin can add them

// Helper function to generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '24h' });
};

// Middleware to verify token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, role = 'citizen', phone, address } = req.body;

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      name,
      role,
      phone,
      address,
      points: 0,
      createdAt: new Date().toISOString()
    };

    users.push(user);

    // Generate token
    const token = generateToken(user.id);

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phone: user.phone,
        address: user.address,
        points: user.points
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user.id);

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phone: user.phone,
        address: user.address,
        points: user.points
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/logout', authenticateToken, (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// User Routes
app.get('/api/users/profile', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    phone: user.phone,
    address: user.address,
    points: user.points
  });
});

app.get('/api/users/stats', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const userRequests = pickupRequests.filter(r => r.userId === userId);
  const userReports = reports.filter(r => r.userId === userId);

  const stats = {
    totalPickups: userRequests.length,
    totalPoints: users.find(u => u.id === userId)?.points || 0,
    pendingRequests: userRequests.filter(r => r.status === 'pending').length,
    completedPickups: userRequests.filter(r => r.status === 'completed').length,
    complaintsSubmitted: userReports.length,
    rewardsEarned: Math.floor((users.find(u => u.id === userId)?.points || 0) / 100)
  };

  res.json(stats);
});

// Pickup Routes
app.post('/api/pickups', authenticateToken, (req, res) => {
  try {
    const { wasteType, address, preferredDate, preferredTime, description } = req.body;
    
    const pickup = {
      id: Date.now().toString(),
      userId: req.user.userId,
      wasteType,
      address,
      preferredDate,
      preferredTime,
      description,
      status: 'pending',
      points: Math.floor(Math.random() * 50) + 10, // Random points 10-60
      createdAt: new Date().toISOString(),
      trackingSteps: [
        { step: 'Request Submitted', completed: true, date: new Date().toISOString().split('T')[0] },
        { step: 'Assigned to Collector', completed: false },
        { step: 'Collected', completed: false },
        { step: 'Processed', completed: false }
      ]
    };

    pickupRequests.push(pickup);
    res.status(201).json(pickup);
  } catch (error) {
    console.error('Pickup creation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/pickups/user', authenticateToken, (req, res) => {
  const userRequests = pickupRequests.filter(r => r.userId === req.user.userId);
  res.json(userRequests);
});

app.get('/api/pickups/all', authenticateToken, (req, res) => {
  // Add user details to pickup requests
  const requestsWithUserDetails = pickupRequests.map(request => {
    const user = users.find(u => u.id === request.userId);
    return {
      ...request,
      userName: user?.name || 'Unknown',
      userPhone: user?.phone || 'N/A',
      userEmail: user?.email || 'N/A'
    };
  });
  
  res.json(requestsWithUserDetails);
});

// Get available requests for collectors (not assigned yet)
app.get('/api/pickups/available', authenticateToken, (req, res) => {
  const availableRequests = pickupRequests
    .filter(request => request.status === 'pending' && !request.assignedCollectorId)
    .map(request => {
      const user = users.find(u => u.id === request.userId);
      return {
        ...request,
        userName: user?.name || 'Unknown',
        userPhone: user?.phone || 'N/A',
        userEmail: user?.email || 'N/A'
      };
    });
  
  res.json({ pickups: availableRequests });
});

// Get assigned requests for a specific collector
app.get('/api/pickups/assigned', authenticateToken, (req, res) => {
  const collectorId = req.user.userId;
  const assignedRequests = pickupRequests
    .filter(request => request.assignedCollectorId === collectorId)
    .map(request => {
      const user = users.find(u => u.id === request.userId);
      return {
        ...request,
        userName: user?.name || 'Unknown',
        userPhone: user?.phone || 'N/A',
        userEmail: user?.email || 'N/A'
      };
    });
  
  res.json({ pickups: assignedRequests });
});

// Accept a pickup request (for collectors)
app.post('/api/pickups/:id/accept', authenticateToken, (req, res) => {
  try {
    const pickupId = req.params.id;
    const collectorId = req.user.userId;
    
    // Find the collector
    const collector = users.find(u => u.id === collectorId && u.role === 'collector');
    if (!collector) {
      return res.status(403).json({ message: 'Only collectors can accept requests' });
    }
    
    // Find the pickup request
    const pickupIndex = pickupRequests.findIndex(r => r.id === pickupId);
    if (pickupIndex === -1) {
      return res.status(404).json({ message: 'Pickup request not found' });
    }
    
    const pickup = pickupRequests[pickupIndex];
    
    // Check if already assigned
    if (pickup.assignedCollectorId) {
      return res.status(400).json({ message: 'This request has already been accepted by another collector' });
    }
    
    // Assign to collector
    pickup.assignedCollectorId = collectorId;
    pickup.collectorName = collector.name;
    pickup.collectorPhone = collector.phone;
    pickup.status = 'assigned';
    pickup.assignedAt = new Date().toISOString();
    
    // Update tracking steps
    pickup.trackingSteps[1] = {
      step: 'Assigned to Collector',
      completed: true,
      date: new Date().toISOString().split('T')[0],
      collectorName: collector.name
    };
    
    res.json({
      message: 'Pickup request accepted successfully',
      pickup
    });
  } catch (error) {
    console.error('Accept pickup error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark pickup as completed (for collectors)
app.post('/api/pickups/:id/complete', authenticateToken, (req, res) => {
  try {
    const pickupId = req.params.id;
    const collectorId = req.user.userId;
    
    // Find the pickup request
    const pickupIndex = pickupRequests.findIndex(r => r.id === pickupId && r.assignedCollectorId === collectorId);
    if (pickupIndex === -1) {
      return res.status(404).json({ message: 'Pickup request not found or not assigned to you' });
    }
    
    const pickup = pickupRequests[pickupIndex];
    
    // Mark as completed
    pickup.status = 'completed';
    pickup.completedAt = new Date().toISOString();
    
    // Update tracking steps
    pickup.trackingSteps[2] = {
      step: 'Collected',
      completed: true,
      date: new Date().toISOString().split('T')[0]
    };
    pickup.trackingSteps[3] = {
      step: 'Processed',
      completed: true,
      date: new Date().toISOString().split('T')[0]
    };
    
    // Add points to user
    const user = users.find(u => u.id === pickup.userId);
    if (user) {
      user.points = (user.points || 0) + pickup.points;
    }
    
    res.json({
      message: 'Pickup marked as completed',
      pickup
    });
  } catch (error) {
    console.error('Complete pickup error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Reports Routes
app.post('/api/reports', authenticateToken, (req, res) => {
  try {
    const { subject, location, description, priority } = req.body;
    
    const report = {
      id: Date.now().toString(),
      userId: req.user.userId,
      subject,
      location,
      description,
      priority,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    reports.push(report);
    res.status(201).json(report);
  } catch (error) {
    console.error('Report creation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/reports/user', authenticateToken, (req, res) => {
  const userReports = reports.filter(r => r.userId === req.user.userId);
  res.json(userReports);
});

// Rewards Routes
app.get('/api/rewards', authenticateToken, (req, res) => {
  const userPoints = users.find(u => u.id === req.user.userId)?.points || 0;
  
  const rewardsWithAvailability = rewards.map(reward => ({
    ...reward,
    available: userPoints >= reward.points
  }));
  
  res.json(rewardsWithAvailability);
});

// Support Routes
app.post('/api/support/contact', authenticateToken, (req, res) => {
  try {
    const { name, email, subject, message, priority } = req.body;
    
    const ticket = {
      id: Date.now().toString(),
      userId: req.user.userId,
      name,
      email,
      subject,
      message,
      priority,
      status: 'open',
      createdAt: new Date().toISOString()
    };

    // In a real app, you'd save this to database and send notifications
    console.log('Support ticket created:', ticket);
    
    res.status(201).json({ 
      message: 'Support ticket created successfully',
      ticketId: ticket.id 
    });
  } catch (error) {
    console.error('Support ticket creation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Smart Waste Management API Server running on port ${PORT}`);
  console.log(`🌐 API Base URL: http://localhost:${PORT}/api`);
  console.log(`📱 Frontend should connect to: http://localhost:${PORT}`);
});

export default app;