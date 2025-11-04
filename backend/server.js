const express = require('express');
const cors = require('cors');

const app = express();
// Use Render's PORT or default to 5000 for local development
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route - FIXED for Render
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Monyetla Career Backend API!',
    status: 'Running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Monyetla Career Backend',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// API test route
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'API is working perfectly!', 
    timestamp: new Date().toISOString()
  });
});

// Handle 404 routes - FIXED: Removed the problematic '*' route
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
    availableRoutes: ['/', '/health', '/api/test'],
    message: 'Check the available routes above'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

// Start server - FIXED for production
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`📍 Health: http://localhost:${PORT}/health`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
});