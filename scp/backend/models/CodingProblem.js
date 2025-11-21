const mongoose = require('mongoose');

const codingProblemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  topic: {
    type: String,
    required: true // e.g., Arrays, Strings, DP, etc.
  },
  inputFormat: String,
  outputFormat: String,
  constraints: [String],
  sampleInput: String,
  sampleOutput: String,
  explanation: String,
  testCases: [{
    input: String,
    expectedOutput: String,
    isHidden: {
      type: Boolean,
      default: false
    }
  }],
  timeLimit: {
    type: Number, // in milliseconds
    default: 2000
  },
  memoryLimit: {
    type: Number, // in MB
    default: 256
  },
  supportedLanguages: [{
    type: String,
    enum: ['javascript', 'python', 'java', 'cpp', 'c']
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  tags: [String],
  solvedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  submissions: {
    type: Number,
    default: 0
  },
  acceptanceRate: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('CodingProblem', codingProblemSchema);

