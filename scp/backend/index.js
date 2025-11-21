require("dotenv").config();
const express = require("express");
const cors = require("cors");
// const session = require("express-session");  // ⚠️ Commented out - not using OAuth for now
// const passport = require("./config/passport");  // ⚠️ Commented out - not using OAuth for now
const connectDB = require("./config/database");
const { register, login, getCurrentUser, verifyToken } = require("./routes/auth");
const { requestPasswordReset, verifyResetToken, resetPassword } = require("./routes/passwordReset");
// const googleAuthRoutes = require("./routes/googleAuth");  // ⚠️ Commented out - not using OAuth for now

const app = express();

// Connect to MongoDB
connectDB();

// CORS configuration
app.use(cors({
  origin: ['http://localhost:4321', 'http://127.0.0.1:4321'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// ⚠️ Session configuration for OAuth - Commented out (not using OAuth for now)
// app.use(session({
//   secret: process.env.SESSION_SECRET || 'your-session-secret',
//   resave: false,
//   saveUninitialized: false,
//   cookie: {
//     secure: process.env.NODE_ENV === 'production',
//     maxAge: 24 * 60 * 60 * 1000 // 24 hours
//   }
// }));

// Initialize Passport - Commented out (not using OAuth for now)
// app.use(passport.initialize());
// app.use(passport.session());

app.get("/", (req, res) => {
  res.send("Node.js API is running with MongoDB");
});

// Test MongoDB endpoint
app.get("/api/test-db", async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const dbStatus = mongoose.connection.readyState;
    const statusMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting'
    };

    res.json({
      success: true,
      database: 'MongoDB',
      status: statusMap[dbStatus],
      message: "Database connection successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Auth routes
app.post("/api/auth/register", register);
app.post("/api/auth/login", login);
app.get("/api/auth/me", verifyToken, getCurrentUser);

// Password reset routes
app.post("/api/auth/forgot-password", requestPasswordReset);
app.get("/api/auth/verify-reset-token/:token", verifyResetToken);
app.post("/api/auth/reset-password", resetPassword);

// Google OAuth routes - Commented out (not using OAuth for now)
// app.use("/api/auth", googleAuthRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
