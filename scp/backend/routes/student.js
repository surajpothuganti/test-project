const express = require('express');
const router = express.Router();
const Test = require('../models/Test');
const Assignment = require('../models/Assignment');
const Note = require('../models/Note');
const TestResult = require('../models/TestResult');
const AssignmentSubmission = require('../models/AssignmentSubmission');
const CodingProblem = require('../models/CodingProblem');
const CodingSubmission = require('../models/CodingSubmission');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// Apply authentication and student authorization to all routes
router.use(protect);
router.use(authorize('student'));

// ==================== STUDENT PROFILE ====================

// @route   GET /api/student/profile
// @desc    Get student profile with details
router.get('/profile', async (req, res) => {
  console.log(`[Student API] Fetching profile for user: ${req.user._id}`);
  try {
    const student = await User.findById(req.user._id)
      .select('-password')
      .populate('batch', 'name code department semester')
      .populate('college', 'name code');

    if (!student) {
      console.error(`[Student API] User not found in DB: ${req.user._id}`);
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Get stats
    const [testsAttempted, assignmentsSubmitted, codingProblemsSolved] = await Promise.all([
      TestResult.countDocuments({ student: req.user._id }),
      AssignmentSubmission.countDocuments({ student: req.user._id }),
      CodingSubmission.countDocuments({ student: req.user._id, status: 'accepted' })
    ]);

    // Get average test score
    const testResults = await TestResult.find({ student: req.user._id });
    const avgScore = testResults.length > 0
      ? testResults.reduce((acc, result) => acc + result.percentage, 0) / testResults.length
      : 0;

    res.json({
      success: true,
      data: {
        ...student.toJSON(),
        stats: {
          testsAttempted,
          assignmentsSubmitted,
          codingProblemsSolved,
          averageScore: avgScore.toFixed(2)
        }
      }
    });
  } catch (error) {
    console.error('[Student API] Error fetching profile:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching student profile',
      error: error.message
    });
  }
});

// ==================== TESTS ====================

// @route   GET /api/student/tests
// @desc    Get all upcoming tests for student
router.get('/tests', async (req, res) => {
  console.log(`[Student API] Fetching tests for user: ${req.user._id}`);
  try {
    const student = await User.findById(req.user._id);
    
    if (!student.batch) {
        console.warn(`[Student API] Student ${req.user._id} has no batch assigned.`);
        return res.json({ success: true, count: 0, data: [] });
    }

    const tests = await Test.find({
      batch: student.batch,
      isPublished: true
    }).sort('scheduledAt');

    // Get student's attempts for each test
    const testsWithAttempts = await Promise.all(
      tests.map(async (test) => {
        const attempts = await TestResult.find({
          test: test._id,
          student: req.user._id
        });

        return {
          ...test.toObject(),
          attempts: attempts.length,
          lastAttempt: attempts.length > 0 ? attempts[attempts.length - 1] : null
        };
      })
    );

    res.json({
      success: true,
      count: testsWithAttempts.length,
      data: testsWithAttempts
    });
  } catch (error) {
    console.error('[Student API] Error fetching tests:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tests',
      error: error.message
    });
  }
});

// @route   GET /api/student/tests/:id
// @desc    Get a specific test
router.get('/tests/:id', async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);

    if (!test || !test.isPublished) {
      console.warn(`[Student API] Test not found or not published: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    res.json({
      success: true,
      data: test
    });
  } catch (error) {
    console.error(`[Student API] Error fetching test ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error fetching test',
      error: error.message
    });
  }
});

// @route   POST /api/student/tests/:id/start
// @desc    Start a test attempt
router.post('/tests/:id/start', async (req, res) => {
  console.log(`[Student API] Starting test ${req.params.id} for user ${req.user._id}`);
  try {
    const test = await Test.findById(req.params.id);

    if (!test || !test.isPublished) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    // Check attempts
    const attempts = await TestResult.countDocuments({
      test: test._id,
      student: req.user._id
    });

    if (attempts >= test.allowedAttempts) {
      console.warn(`[Student API] Max attempts reached for test ${req.params.id} by user ${req.user._id}`);
      return res.status(400).json({
        success: false,
        message: 'Maximum attempts reached'
      });
    }

    const testResult = await TestResult.create({
      test: test._id,
      student: req.user._id,
      totalMarks: test.totalMarks,
      startTime: new Date(),
      attemptNumber: attempts + 1,
      answers: [],
      totalMarksObtained: 0
    });

    res.status(201).json({
      success: true,
      message: 'Test started successfully',
      data: testResult
    });
  } catch (error) {
    console.error(`[Student API] Error starting test ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error starting test',
      error: error.message
    });
  }
});

// @route   PUT /api/student/test-results/:id/submit
// @desc    Submit test answers
router.put('/test-results/:id/submit', async (req, res) => {
  console.log(`[Student API] Submitting test result ${req.params.id}`);
  try {
    const { answers } = req.body;

    const testResult = await TestResult.findOne({
      _id: req.params.id,
      student: req.user._id
    }).populate('test');

    if (!testResult) {
      return res.status(404).json({
        success: false,
        message: 'Test result not found'
      });
    }

    if (testResult.status === 'submitted') {
      return res.status(400).json({
        success: false,
        message: 'Test already submitted'
      });
    }

    // Calculate marks (simplified - needs proper evaluation logic)
    testResult.answers = answers;
    testResult.endTime = new Date();
    testResult.timeTaken = (testResult.endTime - testResult.startTime) / (1000 * 60); // in minutes
    testResult.status = 'submitted';

    // Auto-evaluate MCQ questions
    let totalMarks = 0;
    testResult.answers.forEach((answer, index) => {
      const question = testResult.test.questions[index];
      if (question && question.questionType === 'mcq') {
        if (answer.answer === question.correctAnswer) {
          answer.isCorrect = true;
          answer.marksObtained = question.marks;
          totalMarks += question.marks;
        } else {
          answer.isCorrect = false;
          answer.marksObtained = 0;
        }
      }
    });

    testResult.totalMarksObtained = totalMarks;
    await testResult.save();

    res.json({
      success: true,
      message: 'Test submitted successfully',
      data: testResult
    });
  } catch (error) {
    console.error(`[Student API] Error submitting test result ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error submitting test',
      error: error.message
    });
  }
});

// @route   GET /api/student/test-results
// @desc    Get all test results for student
router.get('/test-results', async (req, res) => {
  try {
    const results = await TestResult.find({ student: req.user._id })
      .populate('test', 'title subject scheduledAt')
      .sort('-createdAt');

    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('[Student API] Error fetching test results:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching test results',
      error: error.message
    });
  }
});

// ==================== ASSIGNMENTS ====================

// @route   GET /api/student/assignments
// @desc    Get all assignments for student
router.get('/assignments', async (req, res) => {
  console.log(`[Student API] Fetching assignments for user: ${req.user._id}`);
  try {
    const student = await User.findById(req.user._id);
    
    if (!student.batch) {
        return res.json({ success: true, count: 0, data: [] });
    }

    const assignments = await Assignment.find({
      batch: student.batch,
      isPublished: true
    }).sort('-createdAt');

    // Check submission status
    const assignmentsWithStatus = await Promise.all(
      assignments.map(async (assignment) => {
        const submission = await AssignmentSubmission.findOne({
          assignment: assignment._id,
          student: req.user._id
        });

        return {
          ...assignment.toObject(),
          submission: submission || null,
          isSubmitted: !!submission
        };
      })
    );

    res.json({
      success: true,
      count: assignmentsWithStatus.length,
      data: assignmentsWithStatus
    });
  } catch (error) {
    console.error('[Student API] Error fetching assignments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching assignments',
      error: error.message
    });
  }
});

// @route   POST /api/student/assignments/:id/submit
// @desc    Submit an assignment
router.post('/assignments/:id/submit', async (req, res) => {
  console.log(`[Student API] Submitting assignment ${req.params.id}`);
  try {
    const { submissionText, attachments } = req.body;

    const assignment = await Assignment.findById(req.params.id);

    if (!assignment || !assignment.isPublished) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found'
      });
    }

    // Check if already submitted
    const existingSubmission = await AssignmentSubmission.findOne({
      assignment: assignment._id,
      student: req.user._id
    });

    if (existingSubmission) {
      return res.status(400).json({
        success: false,
        message: 'Assignment already submitted'
      });
    }

    const submission = await AssignmentSubmission.create({
      assignment: assignment._id,
      student: req.user._id,
      submissionText,
      attachments: attachments || []
    });

    res.status(201).json({
      success: true,
      message: 'Assignment submitted successfully',
      data: submission
    });
  } catch (error) {
    console.error(`[Student API] Error submitting assignment ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error submitting assignment',
      error: error.message
    });
  }
});

// ==================== NOTES ====================

// @route   GET /api/student/notes
// @desc    Get all notes for student's batch
router.get('/notes', async (req, res) => {
  try {
    const student = await User.findById(req.user._id);
    
    if (!student.batch) {
        return res.json({ success: true, count: 0, data: [] });
    }

    const notes = await Note.find({
      batch: student.batch,
      isPublished: true
    })
      .populate('uploadedBy', 'name')
      .sort('-createdAt');

    res.json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    console.error('[Student API] Error fetching notes:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching notes',
      error: error.message
    });
  }
});

// @route   PUT /api/student/notes/:id/download
// @desc    Track note download
router.put('/notes/:id/download', async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      message: 'Download tracked successfully',
      data: note
    });
  } catch (error) {
    console.error(`[Student API] Error tracking download for note ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error tracking download',
      error: error.message
    });
  }
});

// ==================== CODING PRACTICE ====================

// @route   GET /api/student/coding-problems
// @desc    Get all coding problems
router.get('/coding-problems', async (req, res) => {
  try {
    const { difficulty, topic } = req.query;
    const filter = {};

    if (difficulty) filter.difficulty = difficulty;
    if (topic) filter.topic = topic;

    const problems = await CodingProblem.find(filter).sort('difficulty');

    // Check if student has solved each problem
    const problemsWithStatus = await Promise.all(
      problems.map(async (problem) => {
        const solved = await CodingSubmission.findOne({
          problem: problem._id,
          student: req.user._id,
          status: 'accepted'
        });

        const attempts = await CodingSubmission.countDocuments({
          problem: problem._id,
          student: req.user._id
        });

        return {
          ...problem.toObject(),
          isSolved: !!solved,
          attempts
        };
      })
    );

    res.json({
      success: true,
      count: problemsWithStatus.length,
      data: problemsWithStatus
    });
  } catch (error) {
    console.error('[Student API] Error fetching coding problems:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching coding problems',
      error: error.message
    });
  }
});

// @route   GET /api/student/coding-problems/:id
// @desc    Get a specific coding problem
router.get('/coding-problems/:id', async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found'
      });
    }

    res.json({
      success: true,
      data: problem
    });
  } catch (error) {
    console.error(`[Student API] Error fetching coding problem ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error fetching problem',
      error: error.message
    });
  }
});

// @route   POST /api/student/coding-problems/:id/submit
// @desc    Submit code for a problem
router.post('/coding-problems/:id/submit', async (req, res) => {
  console.log(`[Student API] Submitting code for problem ${req.params.id}`);
  try {
    const { code, language } = req.body;

    const problem = await CodingProblem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found'
      });
    }

    // Simplified - In production, you'd actually execute and test the code
    // For now, just create a submission record
    const submission = await CodingSubmission.create({
      problem: problem._id,
      student: req.user._id,
      code,
      language,
      status: 'accepted', // This should be determined by actual code execution
      testCasesPassed: problem.testCases.length,
      totalTestCases: problem.testCases.length,
      executionTime: 0,
      memory: 0
    });

    // Update problem stats
    if (submission.status === 'accepted') {
      if (!problem.solvedBy.includes(req.user._id)) {
        problem.solvedBy.push(req.user._id);
      }
    }
    problem.submissions += 1;
    problem.acceptanceRate = (problem.solvedBy.length / problem.submissions) * 100;
    await problem.save();

    res.status(201).json({
      success: true,
      message: 'Code submitted successfully',
      data: submission
    });
  } catch (error) {
    console.error(`[Student API] Error submitting code for problem ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: 'Error submitting code',
      error: error.message
    });
  }
});

// ==================== LEADERBOARD ====================

// @route   GET /api/student/leaderboard
// @desc    Get leaderboard for student's batch
router.get('/leaderboard', async (req, res) => {
  console.log(`[Student API] Fetching leaderboard for user: ${req.user._id}`);
  try {
    const student = await User.findById(req.user._id);
    
    if (!student.batch) {
        return res.json({ success: true, data: [] });
    }

    const students = await User.find({
      batch: student.batch,
      role: 'student',
      isActive: true
    }).select('name rollNo email profilePic');

    const leaderboard = await Promise.all(
      students.map(async (s) => {
        const testResults = await TestResult.find({ student: s._id, status: 'submitted' });
        const codingSolved = await CodingSubmission.countDocuments({
          student: s._id,
          status: 'accepted'
        });

        const avgScore = testResults.length > 0
          ? testResults.reduce((acc, result) => acc + result.percentage, 0) / testResults.length
          : 0;

        const totalPoints = (avgScore * 10) + (codingSolved * 5);

        return {
          student: s.toJSON(),
          testsAttempted: testResults.length,
          averageScore: avgScore.toFixed(2),
          codingProblemsSolved: codingSolved,
          totalPoints: totalPoints.toFixed(0)
        };
      })
    );

    // Sort by total points
    leaderboard.sort((a, b) => b.totalPoints - a.totalPoints);

    // Add rank
    leaderboard.forEach((entry, index) => {
      entry.rank = index + 1;
    });

    res.json({
      success: true,
      data: leaderboard
    });
  } catch (error) {
    console.error('[Student API] Error fetching leaderboard:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching leaderboard',
      error: error.message
    });
  }
});

module.exports = router;

