const mongoose = require('mongoose');

const assignmentSubmissionSchema = new mongoose.Schema({
  assignment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  submissionText: String,
  attachments: [{
    filename: String,
    url: String,
    uploadedAt: Date
  }],
  submittedAt: {
    type: Date,
    default: Date.now
  },
  isLateSubmission: {
    type: Boolean,
    default: false
  },
  marksObtained: {
    type: Number,
    min: 0
  },
  feedback: String,
  evaluatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  evaluatedAt: Date,
  status: {
    type: String,
    enum: ['submitted', 'evaluated', 'resubmit'],
    default: 'submitted'
  }
}, {
  timestamps: true
});

// Check if submission is late
assignmentSubmissionSchema.pre('save', async function(next) {
  if (this.isNew) {
    const Assignment = mongoose.model('Assignment');
    const assignment = await Assignment.findById(this.assignment);
    if (assignment && this.submittedAt > assignment.dueDate) {
      this.isLateSubmission = true;
    }
  }
  next();
});

module.exports = mongoose.model('AssignmentSubmission', assignmentSubmissionSchema);

