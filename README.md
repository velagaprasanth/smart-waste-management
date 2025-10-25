# Smart Waste Management Platform

A comprehensive waste management platform built with React and Node.js that enables citizens to request waste pickups, track their environmental impact, and earn rewards for responsible waste disposal.

## 🌟 Features

### For Citizens
- **Waste Pickup Requests**: Schedule waste collection with real-time tracking
- **Environmental Impact**: Track your recycling contributions and earn points
- **Rewards System**: Redeem points for eco-friendly rewards
- **Educational Resources**: Learn about waste management and sustainability
- **Support System**: Report issues and get help

### For Administrators
- **Dashboard Overview**: Monitor platform statistics and user activity
- **Request Management**: Assign collectors and track pickup progress
- **User Management**: Manage citizen and collector accounts
- **Analytics**: View comprehensive reports and insights

### For Collectors
- **Task Management**: View assigned pickup tasks and routes
- **Real-time Updates**: Update pickup status and communicate with users
- **Performance Tracking**: Monitor completion rates and earnings

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Backend Setup

1. **Install Backend Dependencies**
   ```bash
   # Navigate to project root
   cd smart-waste-management
   
   # Copy the backend package.json
   copy backend-package.json package.json
   
   # Install dependencies
   npm install
   ```

2. **Start the Backend Server**
   ```bash
   # Start the API server
   node server.js
   ```
   
   The backend server will start on `http://localhost:3001`

### Frontend Setup

1. **Install Frontend Dependencies** (in a new terminal)
   ```bash
   # Make sure you're in the project root
   cd smart-waste-management
   
   # Install React dependencies
   npm install
   ```

2. **Start the Frontend Development Server**
   ```bash
   # Start the React app
   npm run dev
   ```
   
   The frontend will start on `http://localhost:5173`

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Users
- `GET /api/users/profile` - Get user profile
- `GET /api/users/stats` - Get user statistics

### Pickup Requests
- `POST /api/pickups` - Create pickup request
- `GET /api/pickups/user` - Get user's pickup requests
- `GET /api/pickups/all` - Get all pickup requests (admin)

### Reports & Support
- `POST /api/reports` - Submit complaint/report
- `GET /api/reports/user` - Get user's reports
- `POST /api/support/contact` - Submit support ticket

### Rewards
- `GET /api/rewards` - Get available rewards

## 🔐 Authentication

The platform uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 🎯 Demo Accounts

For testing purposes, you can create accounts with the following roles:
- **Citizen**: Register with role 'citizen' (default)
- **Admin**: Register with role 'admin'
- **Collector**: Register with role 'collector'

## 📱 Platform Features

### Real Data Integration
- ✅ JWT Authentication
- ✅ Real API calls (no mock data)
- ✅ User registration and login
- ✅ Pickup request creation and tracking
- ✅ Complaint/report submission
- ✅ Points and rewards system
- ✅ Admin dashboard with real data
- ✅ Collector task management

### User Interface
- ✅ Responsive design for all devices
- ✅ Real-time status updates
- ✅ Interactive dashboards
- ✅ File upload support
- ✅ Loading states and error handling

## 🎨 Assets Used

The platform includes real multimedia content:
- **Background Video**: Waste management promotional video (user-provided)
- **Images**: Environmental impact demonstration images (user-provided)
  - Pollution awareness
  - Organized recycling systems
  - Waste collection containers

## 🔧 Development

### Adding New Features
1. Create API endpoints in `server.js`
2. Add service functions in `src/services/api.js`
3. Update components to use the new services
4. Test the integration

### Environment Variables
- `VITE_API_URL`: Frontend API base URL (defaults to localhost:3001)
- `JWT_SECRET`: Backend JWT secret key
- `PORT`: Backend server port (defaults to 3001)

## 🚀 Deployment

### Backend Deployment
1. Choose a hosting provider (Heroku, Railway, DigitalOcean)
2. Set environment variables
3. Deploy the server.js file with dependencies

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to hosting provider (Vercel, Netlify, GitHub Pages)
3. Update VITE_API_URL to point to your backend

---

**Made with 💚 for a cleaner planet**
