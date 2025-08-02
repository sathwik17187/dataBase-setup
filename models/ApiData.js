const mongoose = require('mongoose');

const apiDataSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    default: 'API Data'
  },
  description: {
    type: String,
    default: 'Data fetched from external API'
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  source_url: {
    type: String,
    required: true
  }
}, {
  timestamps: true // This will add createdAt and updatedAt fields automatically
});

module.exports = mongoose.model('ApiData', apiDataSchema); 