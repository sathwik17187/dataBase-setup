const express = require('express');
const axios = require('axios');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const ApiData = require('./models/ApiData');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/api-data-fetcher';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully.');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
  });

// Routes

// GET all stored data
app.get('/api/data', async (req, res) => {
  try {
    const data = await ApiData.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET data by ID
app.get('/api/data/:id', async (req, res) => {
  try {
    const data = await ApiData.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ error: 'Data not found' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Fetch data from external API and store it
app.post('/api/fetch-and-store', async (req, res) => {
  try {
    const { apiUrl, title, description } = req.body;
    
    if (!apiUrl) {
      return res.status(400).json({ error: 'API URL is required' });
    }

    // Fetch data from external API
    const response = await axios.get(apiUrl);
    const apiData = response.data;

    // Store in MongoDB
    const newData = new ApiData({
      title: title || 'API Data',
      description: description || 'Data fetched from external API',
      data: apiData,
      source_url: apiUrl
    });

    const savedData = await newData.save();
    
    res.json({
      message: 'Data fetched and stored successfully',
      id: savedData._id,
      data: apiData
    });

  } catch (error) {
    console.error('Error fetching data:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch data from API',
      details: error.message 
    });
  }
});

// DELETE data by ID
app.delete('/api/data/:id', async (req, res) => {
  try {
    const result = await ApiData.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Data not found' });
    }
    res.json({ message: 'Data deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT - Update data
app.put('/api/data/:id', async (req, res) => {
  try {
    const { title, description, data } = req.body;
    
    const updatedData = await ApiData.findByIdAndUpdate(
      req.params.id,
      { title, description, data },
      { new: true, runValidators: true }
    );
    
    if (!updatedData) {
      return res.status(404).json({ error: 'Data not found' });
    }
    res.json({ message: 'Data updated successfully', data: updatedData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`API endpoints:`);
  console.log(`  GET  /api/data - Get all stored data`);
  console.log(`  GET  /api/data/:id - Get data by ID`);
  console.log(`  POST /api/fetch-and-store - Fetch from API and store`);
  console.log(`  PUT  /api/data/:id - Update data`);
  console.log(`  DELETE /api/data/:id - Delete data`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log('MongoDB connection closed.');
    process.exit(0);
  });
}); 