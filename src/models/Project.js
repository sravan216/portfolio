const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  techStack: [{
    type: String
  }],
  category: {
    type: String,
    enum: ['Web', 'Mobile', 'ML', 'Other'],
    default: 'Web'
  },
  featured: {
    type: Boolean,
    default: false
  },
  links: {
    github: String,
    live: String,
    demo: String
  },
  image: String,
  order: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
