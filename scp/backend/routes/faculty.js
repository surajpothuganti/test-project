const express = require('express');
const router = express.Router();
const Test = require('../models/Test');
const Assignment = require('../models/Assignment');
const Note = require('../models/Note');
const TestResult = require('../models/TestResult');
const AssignmentSubmission = require('../models/AssignmentSubmission');
const User = require('../models/User');
const Batch = require('../models/Batch');
const { protect, authorize } = require('../middleware/auth');

// Apply authentication and faculty authorization to all routes
router.use(protect);
router.use(authorize('faculty', 'admin'));

// ==================== TEST MANAGEMENT ====================

// @route   GET /api/faculty/tests
// @desc    Get all tests created by faculty
router.get('/tests', async (req, res) => {
  try {
    const tests = await Test.find({ createdBy: req.user._id })
      .populate('batch', 'name code')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: tests.length,
      data: tests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching tests',
      error: error.message
    });
  }
});

// @route   POST /api/faculty/tests
// @desc    Create a new test
router.post('/tests', async (req, res) => {
  try {
    const testData = { ...req.body, createdBy: req.user._id };
    const test = await Test.create(testData);
    
    res.status(201).json({
      success: true,
      message: 'Test created successfully',
      data: test
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating test',
      error: error.message
    });
  }
});

// @route   PUT /api/faculty/tests/:id
// @desc    Update a test
router.put('/tests/:id', async (req, res) => {
  try {
    const test = await Test.findOne({ _id: req.params.id, createdBy: req.user._id });
    
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found or unauthorized'
      });
    }

    Object.assign(test, req.body);
    await test.save();

    res.json({
      success: true,
      message: 'Test updated successfully',
      data: test
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating test',
      error: error.message
    });
  }
});

// @route   DELETE /api/faculty/tests/:id
// @desc    Delete a test
router.delete('/tests/:id', async (req, res) => {
  try {
    const test = await Test.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
    
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found or unauthorized'
      });
    }

    res.json({
      success: true,
      message: 'Test deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting test',
      error: error.message
    });
  }
});

// @route   GET /api/faculty/tests/:id/results
// @desc    Get results for a specific test
router.get('/tests/:id/results', async (req, res) => {
  try {
    const results = await TestResult.find({ test: req.params.id })
      .populate('student', 'name rollNo email')
      .sort('-totalMarksObtained');
    
    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching test results',
      error: error.message
    });
  }
});

// ==================== ASSIGNMENT MANAGEMENT ====================

// @route   GET /api/faculty/assignments
// @desc    Get all assignments created by faculty
router.get('/assignments', async (req, res) => {
  try {
    const assignments = await Assignment.find({ createdBy: req.user._id })
      .populate('batch', 'name code')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: assignments.length,
      data: assignments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching assignments',
      error: error.message
    });
  }
});

// @route   POST /api/faculty/assignments
// @desc    Create a new assignment
router.post('/assignments', async (req, res) => {
  try {
    const assignmentData = { ...req.body, createdBy: req.user._id };
    const assignment = await Assignment.create(assignmentData);
    
    res.status(201).json({
      success: true,
      message: 'Assignment created successfully',
      data: assignment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating assignment',
      error: error.message
    });
  }
});

// @route   PUT /api/faculty/assignments/:id
// @desc    Update an assignment
router.put('/assignments/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findOne({ _id: req.params.id, createdBy: req.user._id });
    
    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found or unauthorized'
      });
    }

    Object.assign(assignment, req.body);
    await assignment.save();

    res.json({
      success: true,
      message: 'Assignment updated successfully',
      data: assignment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating assignment',
      error: error.message
    });
  }
});

// @route   DELETE /api/faculty/assignments/:id
// @desc    Delete an assignment
router.delete('/assignments/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
    
    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found or unauthorized'
      });
    }

    res.json({
      success: true,
      message: 'Assignment deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting assignment',
      error: error.message
    });
  }
});

// @route   GET /api/faculty/assignments/:id/submissions
// @desc    Get all submissions for an assignment
router.get('/assignments/:id/submissions', async (req, res) => {
  try {
    const submissions = await AssignmentSubmission.find({ assignment: req.params.id })
      .populate('student', 'name rollNo email')
      .sort('-submittedAt');
    
    res.json({
      success: true,
      count: submissions.length,
      data: submissions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching submissions',
      error: error.message
    });
  }
});

// @route   PUT /api/faculty/submissions/:id/evaluate
// @desc    Evaluate an assignment submission
router.put('/submissions/:id/evaluate', async (req, res) => {
  try {
    const { marksObtained, feedback, status } = req.body;

    const submission = await AssignmentSubmission.findById(req.params.id)
      .populate('assignment');

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found'
      });
    }

    // Check if faculty created the assignment
    if (submission.assignment.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to evaluate this submission'
      });
    }

    submission.marksObtained = marksObtained;
    submission.feedback = feedback;
    submission.status = status || 'evaluated';
    submission.evaluatedBy = req.user._id;
    submission.evaluatedAt = new Date();

    await submission.save();

    res.json({
      success: true,
      message: 'Submission evaluated successfully',
      data: submission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error evaluating submission',
      error: error.message
    });
  }
});

// ==================== NOTES MANAGEMENT ====================

// @route   GET /api/faculty/notes
// @desc    Get all notes uploaded by faculty
router.get('/notes', async (req, res) => {
  try {
    const notes = await Note.find({ uploadedBy: req.user._id })
      .populate('batch', 'name code')
      .sort('-createdAt');
    // console.log(notes);
    res.json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching notes',
      error: error.message
    });
  }
});

// @route   POST /api/faculty/notes
// @desc    Upload a new note
router.post('/notes', async (req, res) => {
  try {
    const noteData = { ...req.body, uploadedBy: req.user._id };
    const note = await Note.create(noteData);
    
    res.status(201).json({
      success: true,
      message: 'Note uploaded successfully',
      data: note
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading note',
      error: error.message
    });
  }
});

// @route   PUT /api/faculty/notes/:id
// @desc    Update a note
router.put('/notes/:id', async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, uploadedBy: req.user._id });
    
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or unauthorized'
      });
    }

    Object.assign(note, req.body);
    await note.save();

    res.json({
      success: true,
      message: 'Note updated successfully',
      data: note
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating note',
      error: error.message
    });
  }
});

// @route   DELETE /api/faculty/notes/:id
// @desc    Delete a note
router.delete('/notes/:id', async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, uploadedBy: req.user._id });
    
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or unauthorized'
      });
    }

    res.json({
      success: true,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting note',
      error: error.message
    });
  }
});

// ==================== STUDENT PERFORMANCE ====================

// @route   GET /api/faculty/batches/:batchId/performance
// @desc    Get performance of students in a batch
router.get('/batches/:batchId/performance', async (req, res) => {
  try {
    const students = await User.find({ batch: req.params.batchId, role: 'student' })
      .select('name rollNo email');

    const performance = await Promise.all(
      students.map(async (student) => {
        const testResults = await TestResult.find({ student: student._id });
        const assignmentSubmissions = await AssignmentSubmission.find({ 
          student: student._id,
          status: 'evaluated'
        });

        const avgTestScore = testResults.length > 0
          ? testResults.reduce((acc, result) => acc + result.percentage, 0) / testResults.length
          : 0;

        const totalAssignments = assignmentSubmissions.length;
        const completedAssignments = assignmentSubmissions.filter(s => s.marksObtained !== undefined).length;

        return {
          student: student.toJSON(),
          testCount: testResults.length,
          averageTestScore: avgTestScore.toFixed(2),
          assignmentsSubmitted: completedAssignments,
          totalAssignments
        };
      })
    );

    res.json({
      success: true,
      data: performance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching student performance',
      error: error.message
    });
  }
});

// @route   GET /api/faculty/profile
// @desc    Get faculty profile with details
router.get('/profile', async (req, res) => {
  try {
    const faculty = await User.findById(req.user._id).select('-password');
    
    // Get counts
    const [testsCount, assignmentsCount, notesCount] = await Promise.all([
      Test.countDocuments({ createdBy: req.user._id }),
      Assignment.countDocuments({ createdBy: req.user._id }),
      Note.countDocuments({ uploadedBy: req.user._id })
    ]);

    res.json({
      success: true,
      data: {
        ...faculty.toJSON(),
        stats: {
          tests: testsCount,
          assignments: assignmentsCount,
          notes: notesCount
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty profile',
      error: error.message
    });
  }
});

module.exports = router;

