# CampusApp — College Management System

A full-stack web application for managing a college campus. It covers student records, faculty, courses, attendance tracking, notices, and more — built as a backend mini project using the MERN stack.

> **Case Study document:** See [`CASE_STUDY.md`](./CASE_STUDY.md) for the full academic write-up covering introduction, problem statement, design, methods & algorithms, implementation details, results, and references.

---

## Project Description

CampusApp is a role-based college management portal. **Admin, HOD, Faculty, and Students** each get a tailored view of the same system. Faculty and HOD can mark attendance and post notices. Admins and HODs manage students, faculty, and courses. Students can view their courses, notices posted for them, and their own results. The backend exposes a REST API secured with JWT authentication, and the frontend is a React SPA with a clean sidebar layout.

---

## Key Features

- JWT-based login with role-aware access (admin / hod / faculty / student)
- **4 distinct roles** — Admin (full control), HOD (same as admin), Faculty (teaching ops), Student (view only)
- Protected routes — unauthenticated users are redirected to login
- Dashboard with live stat cards (students, faculty, courses, at-risk count)
- Area and bar charts on the dashboard (using Recharts)
- Student listing with search by roll number and pagination
- Course listing as a card grid accessible to all roles
- Attendance marking form (faculty + HOD) with student/course dropdowns
- At-risk students list — students below 75% attendance highlighted
- Notices board — post, view, and delete notices with audience targeting (all / students / faculty)
- Role-based sidebar — links shown or hidden depending on the logged-in role
- Results page — faculty/HOD add marks/grades per student, anyone can look up results by student
- Assignments page — faculty/HOD post assignments with due dates; all roles can view them
- Events page — create and view campus events with date and venue
- Leave Requests — apply for leave, track status; admin/HOD approve or reject
- Complaints — submit complaints; admin/HOD update status (pending → in-progress → resolved)
- Graceful handling of 403 responses — student dashboard never crashes on restricted endpoints

---

## Technologies Used

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| React Router DOM | 7 | Client-side routing |
| Axios | 1.x | HTTP requests with interceptor for auth headers |
| Recharts | 3.x | Area and bar charts on dashboard |
| CSS (plain) | — | All styling, no UI library |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | — | Runtime |
| Express | 5 | REST API framework |
| MongoDB | — | Database |
| Mongoose | 9 | ODM for MongoDB |
| bcryptjs | 2.x | Password hashing |
| JSON Web Token | 9 | Authentication |
| dotenv | 18 | Environment variable management |
| cors | 2.x | Cross-origin requests |
| nodemon | 3.x | Dev auto-restart |

---

## Folder Structure

```
Backend MiniProject/
├── campus-backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── facultyController.js
│   │   ├── courseController.js
│   │   ├── attendanceController.js
│   │   ├── noticeController.js
│   │   ├── assignmentController.js
│   │   ├── complaintController.js
│   │   ├── eventController.js
│   │   ├── leaveController.js
│   │   └── resultController.js
│   ├── middleware/
│   │   └── authMiddleware.js      # protect + authorizeRoles
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Faculty.js
│   │   ├── Course.js
│   │   ├── Attendance.js
│   │   ├── Notice.js
│   │   ├── Assignment.js
│   │   ├── Complaint.js
│   │   ├── Event.js
│   │   ├── LeaveRequest.js
│   │   └── Result.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── facultyRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── noticeRoutes.js
│   │   ├── assignmentRoutes.js
│   │   ├── complaintRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── leaveRoutes.js
│   │   └── resultRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── campus-frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── axios.js           # Axios instance + auth interceptor
    │   ├── components/
    │   │   ├── Navbar.jsx         # Sidebar navigation
    │   │   ├── Navbar.css
    │   │   └── PrivateRoute.js    # Route protection wrapper
    │   ├── pages/
    │   │   ├── Login.js           # Login page (split layout)
    │   │   ├── Login.css
    │   │   ├── Dashboard.js       # Stat cards + charts + previews
    │   │   ├── Dashboard.css
    │   │   ├── Students.js        # Table with search + pagination
    │   │   ├── Students.css
    │   │   ├── Courses.js         # Course card grid
    │   │   ├── Courses.css
    │   │   ├── Attendance.js      # Mark form + at-risk table
    │   │   ├── Attendance.css
    │   │   ├── Notices.js         # Post + list notices
    │   │   └── Notices.css
    │   ├── App.js                 # Route definitions
    │   ├── index.js
    │   └── index.css              # Global reset + font
    └── package.json
```

---

## Installation

### Prerequisites

- Node.js (v18 or above)
- MongoDB (local instance or MongoDB Atlas)
- npm

### 1. Clone / download the project

```bash
cd "Backend MiniProject"
```

### 2. Install backend dependencies

```bash
cd campus-backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../campus-frontend
npm install
```

---

## Environment Variables

Create a `.env` file inside `campus-backend/` with the following:

```env
MONGO_URI=mongodb://localhost:27017/campusapp
JWT_SECRET=your_secret_key_here
PORT=5001
```

- `MONGO_URI` — your MongoDB connection string. Replace with your Atlas URI if not running locally.
- `JWT_SECRET` — any long random string used to sign JWT tokens.
- `PORT` — defaults to `5001` if not set.

---

## Running the Application

### Start the backend

```bash
cd campus-backend
npm run dev
```

Server starts at `http://localhost:5001`

### Start the frontend

```bash
cd campus-frontend
npm start
```

Frontend opens at `http://localhost:3000`

Both must be running at the same time for the app to work.

---

## Database Configuration

The app uses **MongoDB**. The connection is handled in `campus-backend/config/db.js` using Mongoose.

**Option 1 — Local MongoDB**
Make sure MongoDB is running locally, then set:
```
MONGO_URI=mongodb://localhost:27017/campusapp
```

**Option 2 — MongoDB Atlas**
Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas), get the connection string, and paste it as `MONGO_URI`.

The database and collections are created automatically on first run.

---

## API Reference

Base URL: `http://localhost:5001/api`

All routes except `/auth/login` and `/auth/register` require a `Bearer <token>` header.

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/signup` | Public | Register a new user (roles: admin / hod / faculty / student) |
| POST | `/auth/login` | Public | Login, returns JWT token + role |

### Students
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/students` | Admin, HOD, Faculty | List all students (search + pagination) |
| POST | `/students` | Admin, HOD | Create a student profile |
| GET | `/students/me` | Student | Get own student profile (matched by JWT id) |
| GET | `/students/:id` | All | Get student by ID |
| PUT | `/students/:id` | Admin, HOD | Update student |

### Faculty
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/faculty` | Admin, HOD, Faculty | List all faculty |
| POST | `/faculty` | Admin, HOD | Create faculty profile |
| GET | `/faculty/:id` | All | Get faculty by ID |
| PUT | `/faculty/:id` | Admin, HOD | Update faculty |
| DELETE | `/faculty/:id` | Admin, HOD | Delete faculty |

### Courses
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/courses` | All | List all courses |
| POST | `/courses` | Admin, HOD | Create a course |
| PUT | `/courses/:id` | Admin, HOD | Update course |
| DELETE | `/courses/:id` | Admin, HOD | Delete course |

### Attendance
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/attendance` | Faculty, HOD | Mark attendance |
| GET | `/attendance/student/:studentId` | All | Get one student's attendance |
| GET | `/attendance/percentage` | Admin, HOD, Faculty | Attendance % per student |
| GET | `/attendance/at-risk` | Admin, HOD, Faculty | Students below 75% |

### Notices
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/notices` | All (filtered by role) | List notices |
| POST | `/notices` | Admin, HOD, Faculty | Post a notice |
| DELETE | `/notices/:id` | Admin, HOD, Faculty | Delete a notice |

### Assignments
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/assignments` | All | List all assignments |
| POST | `/assignments` | Admin, HOD, Faculty | Post an assignment |
| DELETE | `/assignments/:id` | Admin, HOD, Faculty | Delete an assignment |

### Events
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/events` | All | List all events |
| POST | `/events` | Admin, HOD, Faculty | Create an event |
| PUT | `/events/:id` | Admin, HOD, Faculty | Update an event |
| DELETE | `/events/:id` | Admin, HOD, Faculty | Delete an event |

### Complaints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/complaints` | All | Submit a complaint |
| GET | `/complaints/my` | All | View own complaints |
| GET | `/complaints` | Admin, HOD | View all complaints |
| PUT | `/complaints/:id/status` | Admin, HOD | Update complaint status |

### Leave Requests
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/leave` | All | Apply for leave |
| GET | `/leave/my` | All | View own leave requests |
| GET | `/leave` | Admin, HOD | View all leave requests |
| PUT | `/leave/:id/status` | Admin, HOD | Approve or reject leave |

### Results
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/results` | Admin, HOD, Faculty | Add a result |
| GET | `/results/student/:studentId` | All | Get results for a student |
| PUT | `/results/:id` | Admin, HOD, Faculty | Update a result |

## Roles & Permissions

| Feature | Admin | HOD | Faculty | Student |
|---|:---:|:---:|:---:|:---:|
| View dashboard stats | ✅ | ✅ | ✅ | ✅ (limited) |
| View / manage students | ✅ | ✅ | View only | ❌ |
| View / manage faculty | ✅ | ✅ | View only | ❌ |
| Create / edit courses | ✅ | ✅ | ❌ | ❌ |
| Mark attendance | ✅ | ✅ | ✅ | ❌ |
| View at-risk students | ✅ | ✅ | ✅ | ❌ |
| Post notices | ✅ | ✅ | ✅ | ❌ |
| Post assignments | ✅ | ✅ | ✅ | ❌ |
| Add results | ✅ | ✅ | ✅ | ❌ |
| Create events | ✅ | ✅ | ✅ | ❌ |
| Approve / reject leave | ✅ | ✅ | ❌ | ❌ |
| Resolve complaints | ✅ | ✅ | ❌ | ❌ |
| View own results | ✅ | ✅ | ✅ | ✅ |
| Submit complaints / leave | ✅ | ✅ | ✅ | ✅ |

---

## Test Accounts

Use these accounts to test different roles after running the app:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@test.com` | `admin123` |
| HOD | `hod@test.com` | `hod123` |
| Faculty | `faculty@test.com` | `faculty123` |
| Student | `neha@test.com` | `test123` |

> All passwords are hashed with bcrypt in the database.

To create an account via Postman:
```
POST http://localhost:5001/api/auth/signup
Content-Type: application/json

{
  "name": "Your Name",
  "email": "you@test.com",
  "password": "yourpassword",
  "role": "admin"   // admin | hod | faculty | student
}
```

---

Since this is a backend project, screenshots focus on the API behaviour and database structure. Add image files to a `screenshots/` folder at the project root and replace the paths below.

### API — Authentication
**POST `/api/auth/login`** — request body with email/password, response returns JWT token and role.

![POST/api/auth/login](./postman/api-auth.png)

### API — Students (Paginated + Populated)
**GET `/api/students?page=1&limit=5`** — response shows `students[]` array with `user` and `course` fields populated, plus `totalPages` and `totalStudents`.

![GET /api/students paginated response](./postman/Students%20—%20Paginated%20+%20Populated%201.png)
![GET /api/students paginated response](./postman/Students%20—%20Paginated%20+%20Populated-2.png)

### API — Attendance At-Risk Aggregation
**GET `/api/attendance/at-risk`** — MongoDB aggregation result showing students below 75% attendance with `presentCount`, `totalClasses`, and calculated `percentage`.

![GET /api/attendance/at-risk aggregation result](./postman/Attendance%20At-Risk.png)


### API — Results
**GET `/api/results/student/:id`** — returns all results for a student with `subject`, `marks`, `maxMarks`, `grade`, and populated `course`.

![GET /api/results/student/:id response](./postman/Results%20by%20Student.png)

### Database — MongoDB Collections
All 11 collections in MongoDB Compass: `users`, `students`, `faculties`, `courses`, `attendances`, `results`, `notices`, `assignments`, `events`, `leaverequests`, `complaints`.

![MongoDB Compass — all collections](./screenshots/collection.png)

### Database — Populated Document
A `students` document showing the `user` reference populated with name and email, and `course` reference populated with course name and code.

![MongoDB populated student document](./screenshots/Populated.png)

### Frontend — Login & Dashboard
Login page and role-based dashboard shown as end-to-end proof the API integrates correctly.

![Login Page](./screenshots/login-page.png)
![Dashboard](./screenshots/dashboard.png)
---

## Unique Features

- **Role-aware dashboard** — students see courses and notices; admin/faculty see student counts, faculty counts, and at-risk data. No crashes on 403s from restricted endpoints.
- **Axios request interceptor** — auth token is automatically attached to every API call from one central place. No manual header setting in any component.
- **`safeFetch` pattern** — dashboard fetches each endpoint independently and silently handles failures, so a single 403 never breaks the whole page.
- **At-risk detection with MongoDB aggregation** — the backend uses `$group` and `$match` in an aggregation pipeline to identify students below 75% attendance in a single database query.
- **Audience-filtered notices** — the backend query filters notices based on the logged-in user's role, so students only ever see notices meant for them.
- **Persistent login** — token stored in `localStorage` means refreshing the page keeps the user logged in. Visiting `/` while already logged in redirects to dashboard automatically.

---

## Assumptions and Limitations

- User accounts must be created via `POST /api/auth/signup` (not `/register` — the endpoint is `/signup`). There is no admin UI for user creation yet.
- The signup endpoint is public — anyone can create any role. In production this should be restricted (e.g. only admins create faculty/HOD accounts).
- HOD has the same permissions as Admin across all routes. The distinction is organisational, not technical.
- The charts on the dashboard use placeholder/static data. Real attendance time-series data would require an additional aggregation endpoint.
- No password reset flow is implemented.
- The app is not production-hardened — CORS is open (`*`), no rate limiting, no HTTPS config.
- MongoDB must be running before starting the backend server.
- Frontend assumes the backend always runs on port `5001`. If you change the port, update `campus-frontend/src/api/axios.js` accordingly.

---

## Author

Ishita Nakhawa,Bhavika Khabya,Ayush Mishra,Gauresh Parab   
Backend Mini Project — College Management System  
Built with Node.js, Express, MongoDB, and React.
