const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: ['mcq', 'coding', 'subjective', 'true-false'],
    required: true
  },
  options: [String], // For MCQ and True-False
  correctAnswer: String, // For MCQ, True-False
  testCases: [{
    input: String,
    expectedOutput: String,
    isHidden: Boolean
  }], // For coding questions
  marks: {
    type: Number,
    required: true,
    min: 0
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  }
});

const testSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  subject: {
    type: String,
    required: true
  },
  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Batch',
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  questions: [questionSchema],
  totalMarks: {
    type: Number,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  scheduledAt: {
    type: Date,
    required: true
  },
  deadline: Date,
  instructions: [String],
  isPublished: {
    type: Boolean,
    default: false
  },
  allowedAttempts: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Test', testSchema);

