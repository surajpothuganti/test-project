const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  questionId: mongoose.Schema.Types.ObjectId,
  answer: String,
  isCorrect: Boolean,
  marksObtained: Number,
  codeSubmission: {
    code: String,
    language: String,
    output: String,
    executionTime: Number
  }
});

const testResultSchema = new mongoose.Schema({
  test: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test',
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  answers: [answerSchema],
  totalMarksObtained: {
    type: Number,
    required: true,
    min: 0
  },
  totalMarks: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    min: 0,
    max: 100
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: Date,
  timeTaken: Number, // in minutes
  attemptNumber: {
    type: Number,
    default: 1
  },
  status: {
    type: String,
    enum: ['started', 'submitted', 'evaluated'],
    default: 'started'
  },
  remarks: String
}, {
  timestamps: true
});

// Calculate percentage before saving
testResultSchema.pre('save', function(next) {
  if (this.totalMarks > 0) {
    this.percentage = (this.totalMarksObtained / this.totalMarks) * 100;
  }
  next();
});

module.exports = mongoose.model('TestResult', testResultSchema);

