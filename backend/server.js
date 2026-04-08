const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/users'));

// Connect to MongoDB (use in-memory for tests)
const connectDB = async () => {
  if (process.env.NODE_ENV === 'test') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri);
  } else {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern-integration';
    console.log('Connecting to MongoDB:', uri);
    await mongoose.connect(uri);
  }
  console.log('MongoDB connected');
};

if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
}

module.exports = app; // for testing

