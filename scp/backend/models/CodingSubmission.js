const mongoose = require('mongoose');

const codingSubmissionSchema = new mongoose.Schema({
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CodingProblem',
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    enum: ['javascript', 'python', 'java', 'cpp', 'c'],
    required: true
  },
  status: {
    type: String,
    enum: ['accepted', 'wrong-answer', 'time-limit-exceeded', 'runtime-error', 'compilation-error'],
    required: true
  },
  testCasesPassed: {
    type: Number,
    default: 0
  },
  totalTestCases: {
    type: Number,
    required: true
  },
  executionTime: Number, // in milliseconds
  memory: Number, // in MB
  output: String,
  error: String
}, {
  timestamps: true
});

module.exports = mongoose.model('CodingSubmission', codingSubmissionSchema);

