const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: function() {
      return !this.googleId; // Password required if not using OAuth
    }
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['admin', 'faculty', 'student'],
    default: 'student',
    required: true
  },
  
  // Student-specific fields
  rollNo: {
    type: String,
    sparse: true, // Allows null/undefined, but must be unique if present
    unique: true
  },
  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Batch'
  },
  college: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'College'
  },
  
  // Faculty-specific fields
  department: String,
  designation: String,
  qualification: String,
  
  // Common fields
  profilePic: String,
  phone: String,
  address: String,
  dateOfBirth: Date,
  
  // OAuth fields
  googleId: {
    type: String,
    sparse: true,
    unique: true
  },
  authProvider: {
    type: String,
    enum: ['local', 'google'],
    default: 'local'
  },
  
  // Password reset
  resetToken: String,
  resetTokenExpires: Date,
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Timestamps
  lastLogin: Date
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get user without sensitive data
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.resetToken;
  delete user.resetTokenExpires;
  delete user.googleId;
  delete user.__v;
  return user;
};

module.exports = mongoose.model('User', userSchema);
