const express = require('express');
const router = express.Router();
const User = require('../models/User');
const College = require('../models/College');
const Batch = require('../models/Batch');
const { protect, authorize } = require('../middleware/auth');

// Apply authentication and admin authorization to all routes
router.use(protect);
router.use(authorize('admin'));

// ==================== COLLEGE MANAGEMENT ====================

// @route   GET /api/admin/colleges
// @desc    Get all colleges
router.get('/colleges', async (req, res) => {
  try {
    const colleges = await College.find().populate('createdBy', 'name email').sort('-createdAt');
    
    res.json({
      success: true,
      count: colleges.length,
      data: colleges
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching colleges',
      error: error.message
    });
  }
});

// @route   POST /api/admin/colleges
// @desc    Create a college
router.post('/colleges', async (req, res) => {
  try {
    const collegeData = { ...req.body, createdBy: req.user._id };
    const college = await College.create(collegeData);
    
    res.status(201).json({
      success: true,
      message: 'College created successfully',
      data: college
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating college',
      error: error.message
    });
  }
});

// @route   PUT /api/admin/colleges/:id
// @desc    Update a college
router.put('/colleges/:id', async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!college) {
      return res.status(404).json({
        success: false,
        message: 'College not found'
      });
    }

    res.json({
      success: true,
      message: 'College updated successfully',
      data: college
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating college',
      error: error.message
    });
  }
});

// @route   DELETE /api/admin/colleges/:id
// @desc    Delete a college
router.delete('/colleges/:id', async (req, res) => {
  try {
    const college = await College.findByIdAndDelete(req.params.id);

    if (!college) {
      return res.status(404).json({
        success: false,
        message: 'College not found'
      });
    }

    res.json({
      success: true,
      message: 'College deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting college',
      error: error.message
    });
  }
});

// ==================== BATCH MANAGEMENT ====================

// @route   GET /api/admin/batches
// @desc    Get all batches
router.get('/batches', async (req, res) => {
  try {
    const batches = await Batch.find()
      .populate('college', 'name code')
      .populate('createdBy', 'name email')
      .populate('facultyMembers', 'name email')
      .sort('-createdAt');
    
    // Count students in each batch
    const batchesWithCount = await Promise.all(
      batches.map(async (batch) => {
        const studentCount = await User.countDocuments({ batch: batch._id, role: 'student' });
        return {
          ...batch.toObject(),
          studentCount
        };
      })
    );

    res.json({
      success: true,
      count: batchesWithCount.length,
      data: batchesWithCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching batches',
      error: error.message
    });
  }
});

// @route   POST /api/admin/batches
// @desc    Create a batch
router.post('/batches', async (req, res) => {
  try {
    const batchData = { ...req.body, createdBy: req.user._id };
    const batch = await Batch.create(batchData);
    
    res.status(201).json({
      success: true,
      message: 'Batch created successfully',
      data: batch
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating batch',
      error: error.message
    });
  }
});

// @route   PUT /api/admin/batches/:id
// @desc    Update a batch
router.put('/batches/:id', async (req, res) => {
  try {
    const batch = await Batch.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!batch) {
      return res.status(404).json({
        success: false,
        message: 'Batch not found'
      });
    }

    res.json({
      success: true,
      message: 'Batch updated successfully',
      data: batch
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating batch',
      error: error.message
    });
  }
});

// @route   DELETE /api/admin/batches/:id
// @desc    Delete a batch
router.delete('/batches/:id', async (req, res) => {
  try {
    const batch = await Batch.findByIdAndDelete(req.params.id);

    if (!batch) {
      return res.status(404).json({
        success: false,
        message: 'Batch not found'
      });
    }

    res.json({
      success: true,
      message: 'Batch deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting batch',
      error: error.message
    });
  }
});

// ==================== FACULTY MANAGEMENT ====================

// @route   GET /api/admin/faculty
// @desc    Get all faculty members
router.get('/faculty', async (req, res) => {
  try {
    const faculty = await User.find({ role: 'faculty' })
      .select('-password')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: faculty.length,
      data: faculty
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty',
      error: error.message
    });
  }
});

// @route   POST /api/admin/faculty
// @desc    Create a faculty member
router.post('/faculty', async (req, res) => {
  try {
    const { email, password, name, department, designation, qualification, phone } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    const faculty = await User.create({
      email,
      password,
      name,
      role: 'faculty',
      department,
      designation,
      qualification,
      phone,
      authProvider: 'local'
    });

    res.status(201).json({
      success: true,
      message: 'Faculty member created successfully',
      data: faculty.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating faculty member',
      error: error.message
    });
  }
});

// @route   PUT /api/admin/faculty/:id
// @desc    Update a faculty member
router.put('/faculty/:id', async (req, res) => {
  try {
    const { name, department, designation, qualification, phone, isActive } = req.body;

    const faculty = await User.findByIdAndUpdate(
      req.params.id,
      { name, department, designation, qualification, phone, isActive },
      { new: true, runValidators: true }
    );

    if (!faculty || faculty.role !== 'faculty') {
      return res.status(404).json({
        success: false,
        message: 'Faculty member not found'
      });
    }

    res.json({
      success: true,
      message: 'Faculty member updated successfully',
      data: faculty.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating faculty member',
      error: error.message
    });
  }
});

// @route   DELETE /api/admin/faculty/:id
// @desc    Delete a faculty member
router.delete('/faculty/:id', async (req, res) => {
  try {
    const faculty = await User.findById(req.params.id);

    if (!faculty || faculty.role !== 'faculty') {
      return res.status(404).json({
        success: false,
        message: 'Faculty member not found'
      });
    }

    await faculty.deleteOne();

    res.json({
      success: true,
      message: 'Faculty member deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting faculty member',
      error: error.message
    });
  }
});

// ==================== STUDENT MANAGEMENT ====================

// @route   GET /api/admin/students
// @desc    Get all students
router.get('/students', async (req, res) => {
  try {
    const { batch, college } = req.query;
    const filter = { role: 'student' };

    if (batch) filter.batch = batch;
    if (college) filter.college = college;

    const students = await User.find(filter)
      .select('-password')
      .populate('batch', 'name code')
      .populate('college', 'name code')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
});

// @route   POST /api/admin/students
// @desc    Create a student
router.post('/students', async (req, res) => {
  try {
    const { email, password, name, rollNo, batch, college, phone } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Check if roll number exists
    if (rollNo) {
      const existingRollNo = await User.findOne({ rollNo });
      if (existingRollNo) {
        return res.status(400).json({
          success: false,
          message: 'Roll number already exists'
        });
      }
    }

    const student = await User.create({
      email,
      password,
      name,
      role: 'student',
      rollNo,
      batch,
      college,
      phone,
      authProvider: 'local'
    });

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating student',
      error: error.message
    });
  }
});

// @route   PUT /api/admin/students/:id
// @desc    Update a student
router.put('/students/:id', async (req, res) => {
  try {
    const { name, rollNo, batch, college, phone, isActive } = req.body;

    const student = await User.findByIdAndUpdate(
      req.params.id,
      { name, rollNo, batch, college, phone, isActive },
      { new: true, runValidators: true }
    );

    if (!student || student.role !== 'student') {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.json({
      success: true,
      message: 'Student updated successfully',
      data: student.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    });
  }
});

// @route   DELETE /api/admin/students/:id
// @desc    Delete a student
router.delete('/students/:id', async (req, res) => {
  try {
    const student = await User.findById(req.params.id);

    if (!student || student.role !== 'student') {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    await student.deleteOne();

    res.json({
      success: true,
      message: 'Student deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    });
  }
});

// ==================== ANALYTICS ====================

// @route   GET /api/admin/analytics
// @desc    Get system analytics
router.get('/analytics', async (req, res) => {
  try {
    const [
      totalStudents,
      totalFaculty,
      totalColleges,
      totalBatches,
      activeStudents,
      activeFaculty
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'faculty' }),
      College.countDocuments(),
      Batch.countDocuments(),
      User.countDocuments({ role: 'student', isActive: true }),
      User.countDocuments({ role: 'faculty', isActive: true })
    ]);

    res.json({
      success: true,
      data: {
        students: { total: totalStudents, active: activeStudents },
        faculty: { total: totalFaculty, active: activeFaculty },
        colleges: totalColleges,
        batches: totalBatches
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics',
      error: error.message
    });
  }
});

module.exports = router;

