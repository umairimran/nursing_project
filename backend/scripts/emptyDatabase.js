const mongoose = require('mongoose');
const connectDB = require('../config/db');

// MongoDB connection URI - use environment variable or default
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/plotmyor';

const emptyDatabase = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Get the database instance
    const db = mongoose.connection.db;
    
    // Get all collection names
    const collections = await db.listCollections().toArray();
    
    console.log('Found collections:', collections.map(col => col.name));
    
    // Delete all documents from each collection
    for (const collection of collections) {
      const result = await db.collection(collection.name).deleteMany({});
      console.log(`Deleted ${result.deletedCount} documents from ${collection.name}`);
    }
    
    console.log('Database emptied successfully!');
    
    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed.');
    
  } catch (error) {
    console.error('Error emptying database:', error);
    process.exit(1);
  }
};

// Run the script
emptyDatabase(); 