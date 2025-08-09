const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const procedureRoutes = require('./routes/procedureRoutes');
const equipmentTypeRoutes = require('./routes/equipmentTypeRoutes');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/procedures', procedureRoutes);
app.use('/api/equipment-types', equipmentTypeRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {  
  console.log(`Server running on port ${PORT}`);
}); 

// Export app for testing
module.exports = app;
