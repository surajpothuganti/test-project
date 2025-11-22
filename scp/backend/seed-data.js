require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Import models
const User = require('./models/User');
const College = require('./models/College');
const Batch = require('./models/Batch');
const Test = require('./models/Test');
const Assignment = require('./models/Assignment');
const Note = require('./models/Note');
const CodingProblem = require('./models/CodingProblem');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lms');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await User.deleteMany({});
    await College.deleteMany({});
    await Batch.deleteMany({});
    await Test.deleteMany({});
    await Assignment.deleteMany({});
    await Note.deleteMany({});
    await CodingProblem.deleteMany({});
    console.log('🗑️  Cleared existing data');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Seed data
const seedData = async () => {
  try {
    console.log('🌱 Starting to seed database...\n');

    // 1. Create Admin User
    console.log('👨‍💼 Creating Admin...');
    const admin = await User.create({
      email: 'admin@lms.com',
      password: 'Admin@123',
      name: 'Admin User',
      role: 'admin',
      phone: '+1234567890',
      isActive: true,
      authProvider: 'local'
    });
    console.log('   ✓ Admin created: admin@lms.com / Admin@123');

    // 2. Create Colleges
    console.log('\n🏫 Creating Colleges...');
    const colleges = await College.insertMany([
      {
        name: 'MIT - Massachusetts Institute of Technology',
        code: 'MIT',
        address: {
          street: '77 Massachusetts Ave',
          city: 'Cambridge',
          state: 'Massachusetts',
          pincode: '02139',
          country: 'USA'
        },
        contactInfo: {
          email: 'info@mit.edu',
          phone: '+1-617-253-1000',
          website: 'https://mit.edu'
        },
        establishedYear: 1861,
        affiliation: 'Private Research University',
        isActive: true,
        createdBy: admin._id
      },
      {
        name: 'Stanford University',
        code: 'STANFORD',
        address: {
          street: '450 Serra Mall',
          city: 'Stanford',
          state: 'California',
          pincode: '94305',
          country: 'USA'
        },
        contactInfo: {
          email: 'info@stanford.edu',
          phone: '+1-650-723-2300',
          website: 'https://stanford.edu'
        },
        establishedYear: 1885,
        affiliation: 'Private Research University',
        isActive: true,
        createdBy: admin._id
      },
      {
        name: 'Indian Institute of Technology Delhi',
        code: 'IITD',
        address: {
          street: 'Hauz Khas',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110016',
          country: 'India'
        },
        contactInfo: {
          email: 'info@iitd.ac.in',
          phone: '+91-11-2659-1749',
          website: 'https://iitd.ac.in'
        },
        establishedYear: 1961,
        affiliation: 'Government Engineering Institute',
        isActive: true,
        createdBy: admin._id
      }
    ]);
    console.log(`   ✓ Created ${colleges.length} colleges`);

    // 3. Create Batches
    console.log('\n📚 Creating Batches...');
    const batches = await Batch.insertMany([
      {
        name: 'Computer Science 2024 - Batch A',
        code: 'CS2024A',
        college: colleges[0]._id,
        department: 'Computer Science',
        semester: 6,
        academicYear: '2024-2025',
        startDate: new Date('2024-08-01'),
        maxStudents: 60,
        isActive: true,
        createdBy: admin._id
      },
      {
        name: 'Computer Science 2024 - Batch B',
        code: 'CS2024B',
        college: colleges[0]._id,
        department: 'Computer Science',
        semester: 6,
        academicYear: '2024-2025',
        startDate: new Date('2024-08-01'),
        maxStudents: 60,
        isActive: true,
        createdBy: admin._id
      },
      {
        name: 'Data Science 2024',
        code: 'DS2024',
        college: colleges[1]._id,
        department: 'Data Science',
        semester: 4,
        academicYear: '2024-2025',
        startDate: new Date('2024-08-01'),
        maxStudents: 45,
        isActive: true,
        createdBy: admin._id
      }
    ]);
    console.log(`   ✓ Created ${batches.length} batches`);

    // 4. Create Faculty Members
    console.log('\n👨‍🏫 Creating Faculty...');
    const faculty = await User.insertMany([
      {
        email: 'john.smith@lms.com',
        password: 'Faculty@123',
        name: 'Dr. John Smith',
        role: 'faculty',
        department: 'Computer Science',
        designation: 'Professor',
        qualification: 'Ph.D. in Computer Science',
        phone: '+1-555-0101',
        isActive: true,
        authProvider: 'local'
      },
      {
        email: 'sarah.johnson@lms.com',
        password: 'Faculty@123',
        name: 'Dr. Sarah Johnson',
        role: 'faculty',
        department: 'Computer Science',
        designation: 'Associate Professor',
        qualification: 'Ph.D. in Artificial Intelligence',
        phone: '+1-555-0102',
        isActive: true,
        authProvider: 'local'
      },
      {
        email: 'michael.brown@lms.com',
        password: 'Faculty@123',
        name: 'Prof. Michael Brown',
        role: 'faculty',
        department: 'Data Science',
        designation: 'Assistant Professor',
        qualification: 'Ph.D. in Machine Learning',
        phone: '+1-555-0103',
        isActive: true,
        authProvider: 'local'
      }
    ]);
    console.log(`   ✓ Created ${faculty.length} faculty members`);
    console.log('   ✓ Faculty credentials: [email] / Faculty@123');

    // 5. Create Students
    console.log('\n👨‍🎓 Creating Students...');
    const students = await User.insertMany([
      {
        email: 'alice.wonder@student.lms.com',
        password: 'Student@123',
        name: 'Alice Wonder',
        role: 'student',
        rollNo: 'CS2024001',
        batch: batches[0]._id,
        college: colleges[0]._id,
        phone: '+1-555-1001',
        isActive: true,
        authProvider: 'local'
      },
      {
        email: 'bob.builder@student.lms.com',
        password: 'Student@123',
        name: 'Bob Builder',
        role: 'student',
        rollNo: 'CS2024002',
        batch: batches[0]._id,
        college: colleges[0]._id,
        phone: '+1-555-1002',
        isActive: true,
        authProvider: 'local'
      },
      {
        email: 'charlie.chaplin@student.lms.com',
        password: 'Student@123',
        name: 'Charlie Chaplin',
        role: 'student',
        rollNo: 'CS2024003',
        batch: batches[0]._id,
        college: colleges[0]._id,
        phone: '+1-555-1003',
        isActive: true,
        authProvider: 'local'
      },
      {
        email: 'diana.prince@student.lms.com',
        password: 'Student@123',
        name: 'Diana Prince',
        role: 'student',
        rollNo: 'CS2024004',
        batch: batches[1]._id,
        college: colleges[0]._id,
        phone: '+1-555-1004',
        isActive: true,
        authProvider: 'local'
      },
      {
        email: 'ethan.hunt@student.lms.com',
        password: 'Student@123',
        name: 'Ethan Hunt',
        role: 'student',
        rollNo: 'DS2024001',
        batch: batches[2]._id,
        college: colleges[1]._id,
        phone: '+1-555-1005',
        isActive: true,
        authProvider: 'local'
      }
    ]);
    console.log(`   ✓ Created ${students.length} students`);
    console.log('   ✓ Student credentials: [email] / Student@123');

    // 6. Create Tests
    console.log('\n📝 Creating Tests...');
    const tests = await Test.insertMany([
      {
        title: 'Data Structures Midterm',
        description: 'Comprehensive test covering Arrays, Linked Lists, Stacks, and Queues',
        subject: 'Data Structures',
        batch: batches[0]._id,
        createdBy: faculty[0]._id,
        questions: [
          {
            questionText: 'What is the time complexity of accessing an element in an array?',
            questionType: 'mcq',
            options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
            correctAnswer: 'O(1)',
            marks: 5,
            difficulty: 'easy'
          },
          {
            questionText: 'Which data structure uses LIFO principle?',
            questionType: 'mcq',
            options: ['Queue', 'Stack', 'Array', 'Tree'],
            correctAnswer: 'Stack',
            marks: 5,
            difficulty: 'easy'
          },
          {
            questionText: 'Implement a function to reverse a linked list',
            questionType: 'coding',
            marks: 20,
            difficulty: 'medium',
            testCases: [
              { input: '1->2->3->4->5', expectedOutput: '5->4->3->2->1', isHidden: false },
              { input: '1->2', expectedOutput: '2->1', isHidden: false }
            ]
          }
        ],
        totalMarks: 30,
        duration: 60,
        scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        isPublished: true,
        allowedAttempts: 2
      },
      {
        title: 'Algorithm Design Quiz',
        description: 'Quick quiz on sorting and searching algorithms',
        subject: 'Algorithms',
        batch: batches[0]._id,
        createdBy: faculty[1]._id,
        questions: [
          {
            questionText: 'What is the average time complexity of QuickSort?',
            questionType: 'mcq',
            options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'],
            correctAnswer: 'O(n log n)',
            marks: 10,
            difficulty: 'medium'
          },
          {
            questionText: 'Binary search requires the array to be sorted',
            questionType: 'true-false',
            options: ['True', 'False'],
            correctAnswer: 'True',
            marks: 5,
            difficulty: 'easy'
          }
        ],
        totalMarks: 15,
        duration: 30,
        scheduledAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        isPublished: true,
        allowedAttempts: 1
      }
    ]);
    console.log(`   ✓ Created ${tests.length} tests`);

    // 7. Create Assignments
    console.log('\n📋 Creating Assignments...');
    const assignments = await Assignment.insertMany([
      {
        title: 'Build a RESTful API',
        description: 'Create a RESTful API using Node.js and Express with CRUD operations for a Book management system. Include authentication and error handling.',
        subject: 'Web Development',
        batch: batches[0]._id,
        createdBy: faculty[0]._id,
        maxMarks: 100,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        submissionType: 'file',
        instructions: [
          'Use Node.js and Express',
          'Implement JWT authentication',
          'Include proper error handling',
          'Write API documentation',
          'Submit GitHub repository link'
        ],
        isPublished: true
      },
      {
        title: 'Machine Learning Project',
        description: 'Build a machine learning model to predict house prices using regression techniques.',
        subject: 'Machine Learning',
        batch: batches[2]._id,
        createdBy: faculty[2]._id,
        maxMarks: 100,
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        submissionType: 'both',
        instructions: [
          'Use Python and scikit-learn',
          'Perform data preprocessing',
          'Try multiple algorithms',
          'Evaluate model performance',
          'Submit Jupyter notebook and report'
        ],
        isPublished: true
      },
      {
        title: 'Database Design Assignment',
        description: 'Design a database schema for an e-commerce platform with proper normalization.',
        subject: 'Database Systems',
        batch: batches[1]._id,
        createdBy: faculty[1]._id,
        maxMarks: 50,
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        submissionType: 'file',
        instructions: [
          'Create ER diagram',
          'Normalize to 3NF',
          'Write SQL schema',
          'Include sample queries',
          'Submit PDF document'
        ],
        isPublished: true
      }
    ]);
    console.log(`   ✓ Created ${assignments.length} assignments`);

    // 8. Create Notes
    console.log('\n📚 Creating Notes...');
    const notes = await Note.insertMany([
      {
        title: 'Introduction to Data Structures',
        description: 'Comprehensive notes on basic data structures',
        subject: 'Data Structures',
        batch: batches[0]._id,
        uploadedBy: faculty[0]._id,
        fileUrl: 'https://example.com/notes/data-structures-intro.pdf',
        filename: 'data-structures-intro.pdf',
        fileType: 'pdf',
        fileSize: 2048000,
        category: 'lecture',
        downloads: 45,
        isPublished: true
      },
      {
        title: 'Sorting Algorithms Reference',
        description: 'Quick reference guide for all sorting algorithms',
        subject: 'Algorithms',
        batch: batches[0]._id,
        uploadedBy: faculty[1]._id,
        fileUrl: 'https://example.com/notes/sorting-algorithms.pdf',
        filename: 'sorting-algorithms.pdf',
        fileType: 'pdf',
        fileSize: 1536000,
        category: 'reference',
        downloads: 67,
        isPublished: true
      },
      {
        title: 'Web Development Syllabus',
        description: 'Complete syllabus for Web Development course',
        subject: 'Web Development',
        batch: batches[0]._id,
        uploadedBy: faculty[0]._id,
        fileUrl: 'https://example.com/notes/web-dev-syllabus.pdf',
        filename: 'web-dev-syllabus.pdf',
        fileType: 'pdf',
        fileSize: 512000,
        category: 'syllabus',
        downloads: 89,
        isPublished: true
      },
      {
        title: 'Machine Learning Basics',
        description: 'Introduction to machine learning concepts',
        subject: 'Machine Learning',
        batch: batches[2]._id,
        uploadedBy: faculty[2]._id,
        fileUrl: 'https://example.com/notes/ml-basics.pdf',
        filename: 'ml-basics.pdf',
        fileType: 'pdf',
        fileSize: 3072000,
        category: 'lecture',
        downloads: 34,
        isPublished: true
      }
    ]);
    console.log(`   ✓ Created ${notes.length} notes`);

    // 9. Create Coding Problems
    console.log('\n💻 Creating Coding Problems...');
    const codingProblems = await CodingProblem.insertMany([
      {
        title: 'Two Sum',
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
        difficulty: 'easy',
        topic: 'Arrays',
        inputFormat: 'Array of integers and target integer',
        outputFormat: 'Array of two indices',
        constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', '-10^9 <= target <= 10^9'],
        sampleInput: '[2, 7, 11, 15], target = 9',
        sampleOutput: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1]',
        testCases: [
          { input: '[2,7,11,15], 9', expectedOutput: '[0,1]', isHidden: false },
          { input: '[3,2,4], 6', expectedOutput: '[1,2]', isHidden: false },
          { input: '[3,3], 6', expectedOutput: '[0,1]', isHidden: true }
        ],
        timeLimit: 2000,
        memoryLimit: 256,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[0]._id,
        tags: ['array', 'hash-table'],
        submissions: 156,
        acceptanceRate: 72
      },
      {
        title: 'Reverse Linked List',
        description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
        difficulty: 'easy',
        topic: 'Linked List',
        inputFormat: 'Head node of linked list',
        outputFormat: 'Head node of reversed linked list',
        constraints: ['The number of nodes in the list is in range [0, 5000]', '-5000 <= Node.val <= 5000'],
        sampleInput: '1 -> 2 -> 3 -> 4 -> 5',
        sampleOutput: '5 -> 4 -> 3 -> 2 -> 1',
        explanation: 'Reverse the direction of all pointers',
        testCases: [
          { input: '1->2->3->4->5', expectedOutput: '5->4->3->2->1', isHidden: false },
          { input: '1->2', expectedOutput: '2->1', isHidden: false },
          { input: '[]', expectedOutput: '[]', isHidden: true }
        ],
        timeLimit: 2000,
        memoryLimit: 256,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[0]._id,
        tags: ['linked-list', 'recursion'],
        submissions: 203,
        acceptanceRate: 65
      },
      {
        title: 'Valid Parentheses',
        description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.',
        difficulty: 'easy',
        topic: 'Stack',
        inputFormat: 'String containing parentheses',
        outputFormat: 'Boolean (true/false)',
        constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only'],
        sampleInput: '()[]{}',
        sampleOutput: 'true',
        explanation: 'All brackets are properly matched and closed',
        testCases: [
          { input: '()', expectedOutput: 'true', isHidden: false },
          { input: '()[]{}', expectedOutput: 'true', isHidden: false },
          { input: '(]', expectedOutput: 'false', isHidden: false },
          { input: '([)]', expectedOutput: 'false', isHidden: true }
        ],
        timeLimit: 1000,
        memoryLimit: 128,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[1]._id,
        tags: ['stack', 'string'],
        submissions: 289,
        acceptanceRate: 81
      },
      {
        title: 'Binary Search',
        description: 'Given a sorted array of integers nums and an integer target, write a function to search target in nums. If target exists, return its index, otherwise return -1.',
        difficulty: 'easy',
        topic: 'Binary Search',
        inputFormat: 'Sorted array and target integer',
        outputFormat: 'Index of target or -1',
        constraints: ['1 <= nums.length <= 10^4', '-10^4 < nums[i], target < 10^4', 'All integers in nums are unique'],
        sampleInput: '[-1,0,3,5,9,12], target = 9',
        sampleOutput: '4',
        explanation: '9 exists in nums and its index is 4',
        testCases: [
          { input: '[-1,0,3,5,9,12], 9', expectedOutput: '4', isHidden: false },
          { input: '[-1,0,3,5,9,12], 2', expectedOutput: '-1', isHidden: false },
          { input: '[5], 5', expectedOutput: '0', isHidden: true }
        ],
        timeLimit: 1500,
        memoryLimit: 256,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp', 'c'],
        createdBy: faculty[1]._id,
        tags: ['binary-search', 'array'],
        submissions: 178,
        acceptanceRate: 88
      },
      {
        title: 'Longest Substring Without Repeating Characters',
        description: 'Given a string s, find the length of the longest substring without repeating characters.',
        difficulty: 'medium',
        topic: 'Sliding Window',
        inputFormat: 'String s',
        outputFormat: 'Integer (length)',
        constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces'],
        sampleInput: 'abcabcbb',
        sampleOutput: '3',
        explanation: 'The answer is "abc", with the length of 3',
        testCases: [
          { input: 'abcabcbb', expectedOutput: '3', isHidden: false },
          { input: 'bbbbb', expectedOutput: '1', isHidden: false },
          { input: 'pwwkew', expectedOutput: '3', isHidden: false },
          { input: '', expectedOutput: '0', isHidden: true }
        ],
        timeLimit: 2000,
        memoryLimit: 256,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[1]._id,
        tags: ['sliding-window', 'hash-table', 'string'],
        submissions: 234,
        acceptanceRate: 58
      },
      {
        title: 'Merge Two Sorted Lists',
        description: 'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list.',
        difficulty: 'medium',
        topic: 'Linked List',
        inputFormat: 'Two linked list heads',
        outputFormat: 'Merged sorted linked list head',
        constraints: ['The number of nodes in both lists is in the range [0, 50]', '-100 <= Node.val <= 100'],
        sampleInput: 'list1 = 1->2->4, list2 = 1->3->4',
        sampleOutput: '1->1->2->3->4->4',
        explanation: 'Merge both sorted lists into one',
        testCases: [
          { input: '1->2->4, 1->3->4', expectedOutput: '1->1->2->3->4->4', isHidden: false },
          { input: '[], []', expectedOutput: '[]', isHidden: false },
          { input: '[], 0', expectedOutput: '0', isHidden: true }
        ],
        timeLimit: 2000,
        memoryLimit: 256,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[0]._id,
        tags: ['linked-list', 'recursion'],
        submissions: 167,
        acceptanceRate: 71
      },
      {
        title: 'Maximum Subarray',
        description: 'Given an integer array nums, find the contiguous subarray which has the largest sum and return its sum.',
        difficulty: 'medium',
        topic: 'Dynamic Programming',
        inputFormat: 'Array of integers',
        outputFormat: 'Integer (maximum sum)',
        constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
        sampleInput: '[-2,1,-3,4,-1,2,1,-5,4]',
        sampleOutput: '6',
        explanation: 'The subarray [4,-1,2,1] has the largest sum = 6',
        testCases: [
          { input: '[-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6', isHidden: false },
          { input: '[1]', expectedOutput: '1', isHidden: false },
          { input: '[5,4,-1,7,8]', expectedOutput: '23', isHidden: true }
        ],
        timeLimit: 2000,
        memoryLimit: 256,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[1]._id,
        tags: ['array', 'dynamic-programming', 'divide-and-conquer'],
        submissions: 198,
        acceptanceRate: 62
      },
      {
        title: 'Climbing Stairs',
        description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
        difficulty: 'hard',
        topic: 'Dynamic Programming',
        inputFormat: 'Integer n',
        outputFormat: 'Integer (number of ways)',
        constraints: ['1 <= n <= 45'],
        sampleInput: '3',
        sampleOutput: '3',
        explanation: 'Three ways: 1+1+1, 1+2, 2+1',
        testCases: [
          { input: '2', expectedOutput: '2', isHidden: false },
          { input: '3', expectedOutput: '3', isHidden: false },
          { input: '5', expectedOutput: '8', isHidden: true },
          { input: '10', expectedOutput: '89', isHidden: true }
        ],
        timeLimit: 1000,
        memoryLimit: 128,
        supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
        createdBy: faculty[1]._id,
        tags: ['dynamic-programming', 'math', 'memoization'],
        submissions: 145,
        acceptanceRate: 54
      }
    ]);
    console.log(`   ✓ Created ${codingProblems.length} coding problems`);

    console.log('\n' + '='.repeat(50));
    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(50));
    
    console.log('\n📊 Summary:');
    console.log(`   👨‍💼 Admin: 1`);
    console.log(`   🏫 Colleges: ${colleges.length}`);
    console.log(`   📚 Batches: ${batches.length}`);
    console.log(`   👨‍🏫 Faculty: ${faculty.length}`);
    console.log(`   👨‍🎓 Students: ${students.length}`);
    console.log(`   📝 Tests: ${tests.length}`);
    console.log(`   📋 Assignments: ${assignments.length}`);
    console.log(`   📚 Notes: ${notes.length}`);
    console.log(`   💻 Coding Problems: ${codingProblems.length}`);

    console.log('\n🔑 Login Credentials:');
    console.log('\n   Admin:');
    console.log('   Email: admin@lms.com');
    console.log('   Password: Admin@123');
    
    console.log('\n   Faculty (all have same password):');
    console.log('   - john.smith@lms.com / Faculty@123');
    console.log('   - sarah.johnson@lms.com / Faculty@123');
    console.log('   - michael.brown@lms.com / Faculty@123');
    
    console.log('\n   Students (all have same password):');
    console.log('   - alice.wonder@student.lms.com / Student@123');
    console.log('   - bob.builder@student.lms.com / Student@123');
    console.log('   - charlie.chaplin@student.lms.com / Student@123');
    console.log('   - diana.prince@student.lms.com / Student@123');
    console.log('   - ethan.hunt@student.lms.com / Student@123');

    console.log('\n🌐 Access the application at: http://localhost:4321');
    console.log('');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
    throw error;
  }
};

// Main execution
const main = async () => {
  await connectDB();
  
  console.log('\n⚠️  WARNING: This will delete all existing data!');
  console.log('Press Ctrl+C within 3 seconds to cancel...\n');
  
  // Wait 3 seconds before proceeding
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  await clearData();
  await seedData();
  
  console.log('✅ All done! Closing connection...\n');
  await mongoose.connection.close();
  process.exit(0);
};

// Run the script
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

