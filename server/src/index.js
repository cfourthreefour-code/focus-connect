const express = require('express');
const cors = require('cors');
require('dotenv').config();

// import database - initialises tables on first run
const db = require('./services/database');


const wellbeingRoutes = require('./routes/wellbeing');

// import route handlers
const newsRoutes = require('./routes/news');
const feedbackRoutes = require('./routes/feedback');
const policyRoutes = require('./routes/policy');
const honoursRoutes = require('./routes/honours');
const orgStructureRoutes = require('./routes/orgStructure')

// initialise Express app
const app = express();
const PORT = process.env.PORT || 3000;

// enable CORS for frontend requests
app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    'http://localhost:5173',
    /\.app\.github\.dev$/
  ].filter(Boolean),
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// parse JSON request bodies
app.use(express.json());

// request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.path}`);
  next();
});

// health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Focus Connect API'
  });
});

// feature routes
app.use('/api/news', newsRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/policy', policyRoutes);
app.use('/api/honours', honoursRoutes);
app.use('/api/wellbeing', wellbeingRoutes);
app.use('/api/org-structure', orgStructureRoutes)





// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path
  });
});

// glob
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});




// start server
app.listen(PORT, () => {
  console.log('═══════════════════════════════════════════');
  console.log('   🏠 Focus Connect API');
  console.log('═══════════════════════════════════════════');
  console.log(`   Status:  Running`);
  console.log(`   Port:    ${PORT}`);
  console.log(`   Time:    ${new Date().toLocaleString()}`);
  console.log('═══════════════════════════════════════════');
});

module.exports = app;