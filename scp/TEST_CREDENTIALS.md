# 🔑 Test Credentials - LMS Application

## 🌐 Access URL
**Frontend:** http://localhost:4321

---

## 👨‍💼 ADMIN DASHBOARD

### Admin User
```
Email: admin@lms.com
Password: Admin@123
```

**Access:** http://localhost:4321/login
- After login, you'll be redirected to Admin Dashboard
- **Can manage:** Colleges, Batches, Faculty, Students, Analytics

---

## 👨‍🏫 FACULTY DASHBOARD

### Faculty Members (All passwords: `Faculty@123`)

1. **Dr. John Smith** (Professor, Computer Science)
   - Email: `john.smith@lms.com`
   - Password: `Faculty@123`

2. **Dr. Sarah Johnson** (Associate Professor, Computer Science)
   - Email: `sarah.johnson@lms.com`
   - Password: `Faculty@123`

3. **Prof. Michael Brown** (Assistant Professor, Data Science)
   - Email: `michael.brown@lms.com`
   - Password: `Faculty@123`

**Access:** http://localhost:4321/login
- After login, you'll be redirected to Faculty Dashboard
- **Can manage:** Tests, Notes, Assignments, Student Performance

---

## 👨‍🎓 STUDENT DASHBOARD

### Students (All passwords: `Student@123`)

1. **Alice Wonder** (CS2024001)
   - Email: `alice.wonder@student.lms.com`
   - Password: `Student@123`
   - Batch: Computer Science 2024 - Batch A

2. **Bob Builder** (CS2024002)
   - Email: `bob.builder@student.lms.com`
   - Password: `Student@123`
   - Batch: Computer Science 2024 - Batch A

3. **Charlie Chaplin** (CS2024003)
   - Email: `charlie.chaplin@student.lms.com`
   - Password: `Student@123`
   - Batch: Computer Science 2024 - Batch A

4. **Diana Prince** (CS2024004)
   - Email: `diana.prince@student.lms.com`
   - Password: `Student@123`
   - Batch: Computer Science 2024 - Batch B

5. **Ethan Hunt** (DS2024001)
   - Email: `ethan.hunt@student.lms.com`
   - Password: `Student@123`
   - Batch: Data Science 2024

**Access:** http://localhost:4321/login
- After login, you'll be redirected to Student Dashboard
- **Can access:** Tests, Coding Problems, Notes, Assignments, Leaderboard

---

## 📊 Sample Data Included

### 🏫 Colleges (3)
- MIT - Massachusetts Institute of Technology
- Stanford University
- Indian Institute of Technology Delhi

### 📚 Batches (3)
- Computer Science 2024 - Batch A (MIT)
- Computer Science 2024 - Batch B (MIT)
- Data Science 2024 (Stanford)

### 📝 Tests (2)
1. **Data Structures Midterm**
   - 30 marks, 60 minutes
   - Scheduled: 2 days from seeding
   - Batch: CS2024A

2. **Algorithm Design Quiz**
   - 15 marks, 30 minutes
   - Scheduled: 5 days from seeding
   - Batch: CS2024A

### 📋 Assignments (3)
1. **Build a RESTful API** (Web Development)
   - Due: 7 days from seeding
   - Max Marks: 100

2. **Machine Learning Project**
   - Due: 14 days from seeding
   - Max Marks: 100

3. **Database Design Assignment**
   - Due: 10 days from seeding
   - Max Marks: 50

### 📚 Notes (4)
- Introduction to Data Structures
- Sorting Algorithms Reference
- Web Development Syllabus
- Machine Learning Basics

### 💻 Coding Problems (8)

**Easy:**
1. Two Sum (Arrays)
2. Reverse Linked List (Linked List)
3. Valid Parentheses (Stack)
4. Binary Search (Binary Search)

**Medium:**
5. Longest Substring Without Repeating Characters (Sliding Window)
6. Merge Two Sorted Lists (Linked List)
7. Maximum Subarray (Dynamic Programming)

**Hard:**
8. Climbing Stairs (Dynamic Programming)

---

## 🧪 Testing Scenarios

### 1. Test Admin Features
1. Login as Admin: `admin@lms.com / Admin@123`
2. View Analytics Dashboard
3. Add a new college
4. Create a new batch
5. Add faculty/students
6. View reports

### 2. Test Faculty Features
1. Login as Faculty: `john.smith@lms.com / Faculty@123`
2. View created tests
3. Create a new test
4. Upload notes
5. Create assignment
6. View student performance

### 3. Test Student Features
1. Login as Student: `alice.wonder@student.lms.com / Student@123`
2. View profile card with stats
3. Check upcoming tests
4. Try coding problems (code editor)
5. Download notes
6. View assignments
7. **Check Leaderboard** 🏆

---

## 🔄 Re-seed Database

If you need fresh data, run:
```bash
cd /Users/psurajkumar/suraj-personal/test-project/scp/backend
node seed-data.js
```

**⚠️ Warning:** This will delete all existing data and create fresh sample data.

---

## 🎯 Quick Test Flow

1. **Start as Student:**
   ```
   Login: alice.wonder@student.lms.com / Student@123
   - View profile
   - Solve "Two Sum" coding problem
   - Download a note
   - Check leaderboard
   ```

2. **Switch to Faculty:**
   ```
   Logout → Login: john.smith@lms.com / Faculty@123
   - Create a new test
   - View student performance
   - Upload a note
   ```

3. **Switch to Admin:**
   ```
   Logout → Login: admin@lms.com / Admin@123
   - View analytics
   - Create a new batch
   - Add students
   ```

---

## 💡 Password Requirements

All passwords in the system must meet these requirements:
- ✅ Minimum 8 characters
- ✅ At least one uppercase letter
- ✅ At least one lowercase letter
- ✅ At least one number
- ✅ At least one special character

**Sample passwords provided:**
- `Admin@123` ✅
- `Faculty@123` ✅
- `Student@123` ✅

---

## 🎉 Ready to Test!

Your LMS is fully populated with sample data. Login and explore all features!

**Frontend:** http://localhost:4321

**Backend API:** http://localhost:3232/api

**Database:** MongoDB (localhost:27017/lms)

---

**Happy Testing! 🚀**

