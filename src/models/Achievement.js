const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  date: {
    type: Date,
    required: true
  },
  category: {
    type: String,
    enum: ['Award', 'Certification', 'Publication', 'Other'],
    default: 'Other'
  },
  link: String,
  order: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Achievement', achievementSchema);
