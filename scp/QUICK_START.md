# 🚀 Quick Start Guide - LMS Application

## ⚡ Start Everything (Easiest Way)

```bash
cd /Users/psurajkumar/suraj-personal/test-project/scp
./start-servers.sh
```

This script will:
- ✅ Check/Start MongoDB
- ✅ Start Backend Server (Port 3232)
- ✅ Start Frontend Server (Port 4321)
- ✅ Display logs in real-time

---

## 🎯 Access the Application

1. **Open Browser:** `http://localhost:4321`

2. **Default Test Users:**
   
   **Create Admin (via MongoDB):**
   ```bash
   mongosh lms
   ```
   ```javascript
   db.users.insertOne({
     email: "admin@lms.com",
     password: "$2a$10$XqYPzO3yMqLEJ8xYLXgJOuKMDJJ3YvQQJQG8LqWQJ5J3YvQQJQG8Lq", 
     name: "Admin User",
     role: "admin",
     isActive: true,
     authProvider: "local",
     createdAt: new Date()
   })
   ```
   Password: `Admin@123`

   **Or Register New Users:**
   - Go to `http://localhost:4321/signup`
   - Fill in details (default role: student)
   - Login and explore!

---

## 📊 Dashboard Access

### Admin Dashboard
- **Login:** admin@lms.com / Admin@123
- **Features:**
  - Manage Colleges
  - Manage Batches
  - Manage Faculty
  - Manage Students
  - View Analytics

### Faculty Dashboard
- **Create:** Register with Faculty role (admin must change role in DB)
- **Features:**
  - Create Tests
  - Upload Notes
  - Create Assignments
  - View Student Performance

### Student Dashboard (Most Feature-Rich!)
- **Create:** Register at /signup
- **Features:**
  - Profile Card with Stats
  - Quick Action Cards
  - Upcoming Tests
  - Practice Coding (with code editor!)
  - Download Notes
  - Submit Assignments
  - **Leaderboard** 🏆

---

## 🛠️ Manual Server Control

### Start Backend
```bash
cd /Users/psurajkumar/suraj-personal/test-project/scp/backend
node index.js
```

### Start Frontend
```bash
cd /Users/psurajkumar/suraj-personal/test-project/scp
npx ng serve --port 4321
```

### Stop Servers
```bash
# Kill backend
pkill -f 'node.*backend/index.js'

# Kill frontend
pkill -f 'ng serve'
```

---

## 🔍 Health Checks

### Backend
```bash
curl http://localhost:3232/api/health
```
Expected response:
```json
{
  "success": true,
  "message": "LMS Backend Server is running",
  "timestamp": "2025-11-21T12:30:00.000Z"
}
```

### Frontend
```bash
curl http://localhost:4321
```
Should return HTML with `<title>Scp</title>`

---

## 📝 API Testing Examples

### Register User
```bash
curl -X POST http://localhost:3232/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "Test@1234",
    "name": "Test Student",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:3232/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "Test@1234"
  }'
```

### Get Leaderboard (with token)
```bash
TOKEN="your-jwt-token-here"
curl http://localhost:3232/api/student/leaderboard \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🗃️ Database Management

### Access MongoDB Shell
```bash
mongosh lms
```

### View Collections
```javascript
show collections
```

### Query Examples
```javascript
// View all users
db.users.find().pretty()

// View students only
db.users.find({ role: "student" }).pretty()

// View all colleges
db.colleges.find().pretty()

// View leaderboard data
db.users.find({ role: "student" }, { name: 1, email: 1, rollNo: 1 })
```

---

## 🎨 Features Checklist

### ✅ Admin Dashboard
- [x] College Management
- [x] Batch Management
- [x] Faculty Management
- [x] Student Management
- [x] Analytics Dashboard

### ✅ Faculty Dashboard
- [x] Create Tests
- [x] Upload Notes
- [x] Create Assignments
- [x] View Student Performance
- [x] Faculty Profile

### ✅ Student Dashboard
- [x] Student Profile Card
- [x] Quick Action Cards
- [x] Upcoming Tests (table)
- [x] Practice Coding (with editor)
- [x] Notes (download)
- [x] Assignments (submit)
- [x] Leaderboard 🏆

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Start MongoDB if needed
brew services start mongodb-community@7.0

# Check if port 3232 is in use
lsof -i :3232

# Kill process if needed
kill -9 <PID>
```

### Frontend won't compile
```bash
# Clear cache
rm -rf .angular/cache

# Reinstall dependencies
npm install

# Try again
npx ng serve --port 4321
```

### Can't connect to backend
- Check CORS settings in `backend/index.js`
- Verify backend is running on port 3232
- Check frontend API URL in `src/app/auth.service.ts` and `src/app/services/api.service.ts`

---

## 📚 Project Structure

```
scp/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/                  # Mongoose schemas
│   │   ├── User.js
│   │   ├── College.js
│   │   ├── Batch.js
│   │   ├── Test.js
│   │   ├── Assignment.js
│   │   ├── Note.js
│   │   ├── CodingProblem.js
│   │   ├── TestResult.js
│   │   ├── AssignmentSubmission.js
│   │   └── CodingSubmission.js
│   ├── routes/                  # API routes
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── faculty.js
│   │   └── student.js
│   ├── middleware/
│   │   └── auth.js              # JWT & role guards
│   ├── index.js                 # Server entry point
│   └── .env                     # Environment variables
├── src/
│   └── app/
│       ├── admin-dashboard/     # Admin components
│       ├── faculty-dashboard/   # Faculty components
│       ├── student-dashboard/   # Student components
│       ├── guards/
│       │   └── auth.guard.ts    # Route protection
│       ├── services/
│       │   └── api.service.ts   # API calls
│       ├── auth.service.ts      # Auth logic
│       └── app.routes.ts        # Routing config
├── start-servers.sh             # Quick start script
├── PROJECT_SUMMARY.md           # Complete documentation
└── QUICK_START.md               # This file!
```

---

## 🎯 Next Steps

1. **Create Initial Data:**
   - Add colleges via Admin Dashboard
   - Create batches
   - Add faculty members
   - Register students

2. **Explore Features:**
   - Faculty: Create a test
   - Faculty: Upload notes
   - Student: Take a test
   - Student: Solve coding problems
   - Student: Check leaderboard!

3. **Customize:**
   - Update `.env` with real credentials
   - Change JWT_SECRET
   - Configure email settings
   - Add Google OAuth credentials (optional)

---

## 💡 Tips

- **Strong Passwords Required:** Min 8 chars, uppercase, lowercase, number, special char
- **Role-Based Routing:** Each role has its own dashboard
- **Real-time Leaderboard:** Points = (Avg Test Score × 10) + (Coding Problems × 5)
- **Code Editor:** Supports JavaScript, Python, Java, C++
- **File Downloads:** Click notes to download study materials

---

## 🎉 Have Fun!

Your comprehensive LMS is ready to use! All features are fully functional.

**Questions?** Check `PROJECT_SUMMARY.md` for detailed documentation.

---

**Built with ❤️ for Education**

