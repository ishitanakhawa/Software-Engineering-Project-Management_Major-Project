# Case Study — CampusApp: College Management System

**Course:** Backend Development Mini Project  
**Technology Stack:** Node.js · Express.js · MongoDB · React.js  
**Authors:** Ishita Nakhawa, Bhavika Khabya, Ayush Mishra, Gauresh Parab

---

## 1. Introduction to the Case Study

Educational institutions today manage a large volume of day-to-day operational data — student records, faculty assignments, course enrollments, attendance, examination results, complaints, leave requests, notices, and events. Traditionally, colleges handle these through separate systems or manual paperwork, which creates data silos, communication gaps, and administrative delays.

This case study documents the design, development, and implementation of **CampusApp**, a unified college management system built as a backend-focused mini project. The system exposes a RESTful API built with Node.js and Express.js, uses MongoDB as the primary database, and is consumed by a React.js frontend. The project demonstrates real-world backend engineering concepts including JWT-based authentication, role-based access control, MongoDB aggregation pipelines, search with pagination, and structured API design following the MVC (Model-View-Controller) pattern.

The goal is not just to build a working application, but to demonstrate backend-specific skills: secure API design, database schema relationships, middleware chaining, and data analytics through aggregation.

---

## 2. Problem Statement / Case Background (Abstract)

### The Problem

Colleges often operate with fragmented systems. Attendance is maintained in registers, results in spreadsheets, notices on physical boards, and complaints through informal emails. This fragmentation causes:

- Faculty spending time on manual attendance calculations to identify defaulters
- Students unaware of notices or assignment deadlines posted elsewhere
- Administrators with no single view of student performance or at-risk cases
- Leave and complaint requests getting lost or delayed without a formal tracking system

### The Gap

No single lightweight system exists that combines all these modules under one authenticated, role-aware API — one that is simple enough for a college project yet demonstrates production-level backend patterns.

### The Solution — CampusApp

CampusApp provides a single unified REST API that:

- Authenticates users using **JWT tokens** and enforces **role-based access** across 4 roles (Admin, HOD, Faculty, Student)
- Manages **10 operational modules** (students, faculty, courses, attendance, results, assignments, notices, events, leave requests, complaints)
- Computes **attendance analytics** using MongoDB aggregation pipelines — identifying at-risk students (below 75%) in a single database query
- Implements **search and pagination** so large student datasets load efficiently
- Stores all data in **MongoDB** across 11 collections with proper document references (ObjectId relationships)

The React frontend serves as a visual proof-of-concept that the API works end-to-end, but the primary focus is the backend architecture.

---

## 3. Problem Statement / Case Study Design

### 3.1 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     React Frontend                       │
│  Login → Dashboard → Students / Attendance / Results    │
│  Axios interceptor auto-attaches Bearer token           │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP (JSON)
                         ▼
┌─────────────────────────────────────────────────────────┐
│               Express.js REST API (Port 5001)           │
│                                                         │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │   Routes    │→ │  Middleware  │→ │  Controllers  │  │
│  │ 11 modules  │  │ protect +    │  │ Business      │  │
│  │             │  │ authorizeRole│  │ logic + DB    │  │
│  └─────────────┘  └──────────────┘  └───────┬───────┘  │
└──────────────────────────────────────────────┼──────────┘
                                               │ Mongoose
                                               ▼
┌─────────────────────────────────────────────────────────┐
│                 MongoDB (campusDB)                       │
│  users · students · faculties · courses · attendances   │
│  results · notices · assignments · events               │
│  leaverequests · complaints                             │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Database Schema Design

Each collection maps to a Mongoose model. References between collections use `ObjectId` — Mongoose's `.populate()` resolves them at query time (equivalent of a JOIN).

**Key relationships:**

```
User (1) ──────── (1) Student
                       │
                       └── course → Course

Attendance ──── student → Student
           └─── course  → Course
           └─── markedBy → User

Result ──── student → Student
       └─── course  → Course

Assignment ──── course   → Course
           └─── postedBy → User

Notice ──── postedBy → User

LeaveRequest ──── appliedBy → User
Complaint    ──── submittedBy → User
```

**User roles defined in schema enum:**
```js
role: { type: String, enum: ["admin", "hod", "faculty", "student"] }
```

### 3.3 Role Design

| Role | Level | Key Permissions |
|---|---|---|
| Admin | Superuser | Full CRUD on all modules |
| HOD | Superuser | Same as Admin — manages students, faculty, courses, attendance |
| Faculty | Operational | Mark attendance, post assignments/notices, add results |
| Student | Read-only | View own results, submit complaints/leave, view notices |

### 3.4 API Design Principles

- Base URL: `http://localhost:5001/api`
- All endpoints return `application/json`
- Authentication via `Authorization: Bearer <token>` header
- Errors return structured JSON: `{ "message": "..." }` with appropriate HTTP status codes
- Successful creates return `201 Created`, reads return `200 OK`

### 3.5 Module Breakdown

| Module | Collections | Key Endpoints |
|---|---|---|
| Auth | users | POST /signup, POST /login |
| Students | students, users | GET /students (paginated), GET /students/me |
| Faculty | faculties, users | Full CRUD |
| Courses | courses | Full CRUD |
| Attendance | attendances | POST (mark), GET /at-risk (aggregation) |
| Results | results | POST (add), GET /student/:id |
| Assignments | assignments | POST, GET, DELETE |
| Notices | notices | POST, GET (role-filtered), DELETE |
| Events | events | Full CRUD |
| Leave | leaverequests | POST (apply), PUT /status (approve/reject) |
| Complaints | complaints | POST (submit), PUT /status (resolve) |

---

## 4. Methods & Algorithms / Technology Applied

### 4.1 JWT Authentication (JSON Web Tokens)

**What it is:** A stateless authentication mechanism. After login, the server signs a token containing the user's ID and role. The client stores it and sends it with every request.

**How it is applied:**

```js
// utils/generateToken.js
const jwt = require("jsonwebtoken");

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },               // payload embedded in the token
    process.env.JWT_SECRET,     // secret used to sign and verify
    { expiresIn: "7d" }         // token valid for 7 days
  );
};
```

On login, the server returns this token. On every protected request, the `protect` middleware decodes it:

```js
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded; // { id, role } available to all downstream controllers
```

If the token is missing, expired, or tampered with → `401 Unauthorized`.

---

### 4.2 Role-Based Access Control — Middleware Factory Pattern

**What it is:** A design pattern where `authorizeRoles` is a function that returns a middleware function. This makes role restrictions reusable and declarative.

**How it is applied:**

```js
// middleware/authMiddleware.js
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied for this role" });
    }
    next();
  };
};
```

Applied on routes as a composable chain:

```js
// Only admin and HOD can create students
router.post("/", protect, authorizeRoles("admin", "hod"), createStudent);

// Admin, HOD, and faculty can view all students
router.get("/", protect, authorizeRoles("admin", "hod", "faculty"), getStudents);

// Any logged-in user can fetch their own profile — no role restriction
router.get("/me", protect, getMyStudentProfile);
```

Each route clearly declares its security requirements in one line.

---

### 4.3 Password Hashing — bcrypt

**What it is:** A one-way hashing algorithm specifically designed for passwords. It applies a salt (random value) and a cost factor to make brute-force attacks computationally expensive.

**How it is applied:**

```js
// On signup — hash before saving
const salt = await bcrypt.genSalt(10); // cost factor 10
const hashedPassword = await bcrypt.hash(password, salt);
await User.create({ name, email, password: hashedPassword, role });

// On login — compare without decrypting
const isMatch = await bcrypt.compare(plainTextPassword, user.password);
if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });
```

Plain text passwords are never stored or compared directly.

---

### 4.4 MongoDB Aggregation Pipeline

**What it is:** MongoDB's way of processing documents through multiple transformation stages — similar to a Unix pipe. Each stage takes the previous stage's output as its input.

**How it is applied — at-risk student detection:**

```js
const result = await Attendance.aggregate([
  // Stage 1: Group all records by student, count total and present classes
  {
    $group: {
      _id: "$student",
      totalClasses: { $sum: 1 },
      presentCount: {
        $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] }
        //     ↑ conditional sum: +1 if present, +0 if absent
      },
    },
  },

  // Stage 2: Calculate attendance percentage
  {
    $project: {
      totalClasses: 1,
      presentCount: 1,
      percentage: {
        $multiply: [{ $divide: ["$presentCount", "$totalClasses"] }, 100]
      },
    },
  },

  // Stage 3: Filter — only keep students below 75%
  {
    $match: { percentage: { $lt: 75 } },
  },

  // Stage 4: $lookup — join with students collection (like a SQL JOIN)
  {
    $lookup: {
      from: "students",
      localField: "_id",
      foreignField: "_id",
      as: "studentInfo",
    },
  },

  // Stage 5: Flatten the array $lookup creates
  { $unwind: "$studentInfo" },
]);
```

The entire computation runs inside MongoDB — no JavaScript loop required. This scales efficiently even with thousands of attendance records.

---

### 4.5 Mongoose Population — Resolving References

**What it is:** When MongoDB stores a reference as an ObjectId, `.populate()` replaces it with the full referenced document at query time.

**How it is applied:**

```js
// Student schema stores ObjectId references
const studentSchema = new mongoose.Schema({
  user:   { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  rollNumber: String,
  year: Number,
});

// Controller — populate both references in one query
const students = await Student.find(query)
  .populate("user",   "name email role")    // only these fields from User
  .populate("course", "courseName courseCode"); // only these from Course
```

Without populate, the API would return raw ObjectIds. With populate, it returns readable nested objects.

---

### 4.6 Search and Pagination

**What it is:** Pagination limits how many documents are returned per request using `skip` and `limit`. Search uses MongoDB's `$regex` operator for case-insensitive pattern matching.

**How it is applied:**

```js
const getStudents = async (req, res) => {
  const { search, page = 1, limit = 5 } = req.query;

  let query = {};
  if (search) {
    // $regex = pattern match, $options: "i" = case-insensitive
    query.rollNumber = { $regex: search, $options: "i" };
  }

  const students = await Student.find(query)
    .skip((page - 1) * limit)  // page 2 with limit 5 → skip 5
    .limit(Number(limit));

  const total = await Student.countDocuments(query);

  res.json({
    students,
    totalPages: Math.ceil(total / limit),
    currentPage: Number(page),
    totalStudents: total,
  });
};
```

The frontend uses `totalPages` to render prev/next buttons.

---

### 4.7 MVC Architecture

**What it is:** Model-View-Controller separates the application into three responsibilities:
- **Model** (`models/`) — schema definition and data shape
- **Controller** (`controllers/`) — business logic, what to do with a request
- **Route** (`routes/`) — URL and HTTP method mapping

**Request flow:**

```
POST /api/attendance
  → attendanceRoutes.js         (which controller to call)
  → protect middleware          (is token valid?)
  → authorizeRoles middleware   (is role allowed?)
  → markAttendance controller   (create the document)
  → Attendance.create()         (Mongoose model writes to MongoDB)
  → res.json(attendance)        (JSON response to client)
```

---

### 4.8 Input Validation

**What it is:** Checking request body fields before attempting database operations. Returns a descriptive `400 Bad Request` if required fields are missing or invalid.

**How it is applied:**

```js
// attendanceController.js
if (!student || !course || !date || !status) {
  return res.status(400).json({
    message: "student, course, date and status are required"
  });
}

// resultController.js
if (marks < 0 || marks > maxMarks) {
  return res.status(400).json({
    message: `marks must be between 0 and ${maxMarks}`
  });
}
```

Mongoose schema-level validation (e.g. `required: true`, `enum`) provides a second layer of defense.

---

### 4.9 Environment Variables — dotenv

Sensitive configuration (database URI, JWT secret) is stored in a `.env` file and never hardcoded.

```
MONGO_URI=mongodb://localhost:27017/campusDB
JWT_SECRET=campusSecretKey123
PORT=5001
```

Accessed in code as `process.env.MONGO_URI`, `process.env.JWT_SECRET`.

---

### 4.10 REST API Design

HTTP methods map to CRUD operations:

| HTTP Method | Operation | Example |
|---|---|---|
| GET | Read | `GET /api/students` |
| POST | Create | `POST /api/attendance` |
| PUT | Update | `PUT /api/leave/:id/status` |
| DELETE | Delete | `DELETE /api/assignments/:id` |

Status codes communicate the result: `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Server Error`.

---

## 5. Implementation Details and Snapshots

### 5.1 Project Structure

```
campus-backend/
├── config/db.js              ← MongoDB connection using Mongoose
├── middleware/
│   └── authMiddleware.js     ← protect() + authorizeRoles()
├── models/                   ← 11 Mongoose schemas
├── controllers/              ← 11 controller files (business logic)
├── routes/                   ← 11 route files (URL mapping)
├── utils/generateToken.js    ← JWT token generation
├── scripts/rehashPasswords.js← One-time bcrypt migration script
├── .env                      ← Environment variables (not committed)
└── server.js                 ← Express app entry point
```

### 5.2 Server Entry Point

```js
// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();
app.use(cors());
app.use(express.json());

// Mount all 11 route groups
app.use("/api/auth",        authRoutes);
app.use("/api/students",    studentRoutes);
app.use("/api/attendance",  attendanceRoutes);
// ... 8 more route groups

app.listen(process.env.PORT || 5001);
```

### 5.3 Key API Responses

**Login response:**
```json
{
  "_id": "6ab4b79e229c5e51cb4e2d58",
  "name": "Neha Kapoor",
  "email": "neha@test.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Students list (paginated + populated):**
```json
{
  "students": [
    {
      "_id": "6ab4b85e...",
      "rollNumber": "MCA001",
      "year": 1,
      "user": { "name": "Neha Kapoor", "email": "neha@test.com" },
      "course": { "courseName": "Master of Computer Applications", "courseCode": "MCA301" }
    }
  ],
  "totalPages": 2,
  "currentPage": 1,
  "totalStudents": 8
}
```

**At-risk aggregation response:**
```json
[
  {
    "_id": "6ab4b85e...",
    "totalClasses": 20,
    "presentCount": 13,
    "percentage": 65.0,
    "studentInfo": { "rollNumber": "BCA002", ... }
  }
]
```

**Validation error:**
```json
{ "message": "student, course, date and status are required" }
```

**403 Forbidden (wrong role):**
```json
{ "message": "Access denied for this role" }
```

### 5.4 MongoDB Collections

All 11 collections verified present in the database:

```
assignments    attendances    complaints
courses        events         faculties
leaverequests  notices        results
students       users
```

### 5.5 Test Accounts Available

| Role | Email | Password |
|---|---|---|
| Admin | admin@test.com | admin123 |
| HOD | hod@test.com | hod123 |
| Faculty | faculty@test.com | faculty123 |
| Student | neha@test.com | test123 |

> All passwords are stored as bcrypt hashes in the database.

---

## 6. Results and Conclusion

### 6.1 What Was Achieved

| Requirement | Status |
|---|---|
| 4 roles: Admin, HOD, Faculty, Student | ✅ Implemented |
| 10 operational modules | ✅ All implemented |
| 11 MongoDB collections | ✅ All present |
| JWT authentication | ✅ Implemented |
| Role-based authorization middleware | ✅ Implemented |
| MongoDB aggregation pipeline | ✅ Implemented (at-risk detection) |
| $lookup (cross-collection join) | ✅ Used in aggregation |
| Attendance analytics (at-risk < 75%) | ✅ Implemented |
| Pagination | ✅ Implemented with skip/limit |
| Search | ✅ Implemented with $regex |
| API input validation | ✅ Implemented |
| Password hashing (bcrypt) | ✅ Implemented |
| REST API design | ✅ Proper HTTP methods and status codes |
| Full-stack integration (frontend + backend) | ✅ React frontend consuming the API |

### 6.2 Key Technical Outcomes

**Backend-focused outcomes:**

1. **Aggregation pipeline** — the at-risk feature demonstrates how MongoDB can be used as a computation engine, not just a storage layer. A single aggregation query replaces what would otherwise require loading all records into JavaScript and looping.

2. **Middleware composability** — the `authorizeRoles(...roles)` factory pattern means any route can declare its access requirements in one readable line. Adding a new role to any endpoint is a one-word change.

3. **`GET /api/students/me`** — demonstrates identity-based lookup. A student fetches their own profile by being logged in — no ID needed in the URL — because the JWT payload contains their User ID, which is matched against the `user` field in the Student collection.

### 6.3 Limitations and Future Scope

| Limitation | Future Improvement |
|---|---|
| Passwords stored with bcrypt but no password reset | Add email-based reset flow |
| CORS is open (`*`) | Restrict to specific frontend origin in production |
| No rate limiting | Add `express-rate-limit` middleware |
| Charts use static placeholder data | Add a time-series aggregation endpoint for real chart data |
| Signup endpoint is public | Restrict faculty/admin/HOD account creation to admins only |
| No file uploads | Add assignment file submission using Multer |

### 6.4 Conclusion

CampusApp successfully demonstrates a production-style backend API using the MERN stack. The project goes beyond basic CRUD by implementing JWT authentication, composable role-based middleware, MongoDB aggregation for analytics, and proper input validation. Every module required by the project specification — students, faculty, courses, attendance, assignments, notices, events, results, complaints, and leave requests — is implemented with appropriate role restrictions and structured JSON responses.

The backend is fully integrated with a React frontend that adapts its UI based on the logged-in user's role, proving the API works correctly end-to-end.

---

## 7. References

1. **Node.js Documentation** — https://nodejs.org/en/docs
2. **Express.js Documentation** — https://expressjs.com/en/4x/api.html
3. **MongoDB Manual — Aggregation Pipeline** — https://www.mongodb.com/docs/manual/core/aggregation-pipeline/
4. **MongoDB Manual — `$lookup`** — https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/
5. **Mongoose Documentation** — https://mongoosejs.com/docs/
6. **JSON Web Tokens (JWT) — Introduction** — https://jwt.io/introduction/
7. **jsonwebtoken npm package** — https://www.npmjs.com/package/jsonwebtoken
8. **bcryptjs npm package** — https://www.npmjs.com/package/bcryptjs
9. **dotenv npm package** — https://www.npmjs.com/package/dotenv
10. **React Documentation** — https://react.dev
11. **React Router v7** — https://reactrouter.com/en/main
12. **Axios — HTTP Client** — https://axios-http.com/docs/intro
13. **Recharts — Chart Library** — https://recharts.org/en-US/
14. **REST API Design Best Practices** — https://restfulapi.net/
15. **HTTP Status Codes Reference** — https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
