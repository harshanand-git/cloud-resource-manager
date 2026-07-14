const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  resourceName: {
    type: String,
    required: true
  },
  provider: {
    type: String,
    required: true
  },
  cpu: {
    type: Number,
    required: true
  },
  memory: {
    type: Number,
    required: true
  },
  storage: {
    type: Number,
    required: true
  },
  monthlyCost: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['ACTIVE', 'IDLE', 'STOPPED'],
    default: 'ACTIVE'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resource', ResourceSchema);
