const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const connectDB = require("../config/db");

const User = require("../models/User");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const Course = require("../models/Course");
const Attendance = require("../models/Attendance");
const Result = require("../models/Result");
const Notice = require("../models/Notice");
const Assignment = require("../models/Assignment");
const Event = require("../models/Event");
const Complaint = require("../models/Complaint");
const LeaveRequest = require("../models/LeaveRequest");

const seedData = async () => {
  try {
    await connectDB();

    console.log("Clearing existing data...");

    await Promise.all([
      User.deleteMany({}),
      Student.deleteMany({}),
      Faculty.deleteMany({}),
      Course.deleteMany({}),
      Attendance.deleteMany({}),
      Result.deleteMany({}),
      Notice.deleteMany({}),
      Assignment.deleteMany({}),
      Event.deleteMany({}),
      Complaint.deleteMany({}),
      LeaveRequest.deleteMany({})
    ]);

    console.log("Existing data cleared");

    // -----------------------------
    // PASSWORDS
    // -----------------------------

    const adminPassword = await bcrypt.hash("admin123", 10);
    const hodPassword = await bcrypt.hash("hod123", 10);
    const facultyPassword = await bcrypt.hash("faculty123", 10);
    const studentPassword = await bcrypt.hash("test123", 10);

    // -----------------------------
    // USERS
    // -----------------------------

    const admin = await User.create({
      name: "Admin",
      email: "admin@test.com",
      password: adminPassword,
      role: "admin"
    });

    const hod = await User.create({
      name: "Dr. Rajesh Sharma",
      email: "hod@test.com",
      password: hodPassword,
      role: "hod"
    });

    const faculty = await User.create({
      name: "Prof. Amit Patil",
      email: "faculty@test.com",
      password: facultyPassword,
      role: "faculty"
    });

    const studentUser = await User.create({
      name: "Neha Sharma",
      email: "neha@test.com",
      password: studentPassword,
      role: "student"
    });

    console.log("Users created");

    // -----------------------------
    // COURSES
    // -----------------------------

    const course1 = await Course.create({
      courseName: "Java Programming",
      courseCode: "CSE201",
      duration: 6,
      department: "Computer Science"
    });

    const course2 = await Course.create({
      courseName: "Database Management Systems",
      courseCode: "CSE202",
      duration: 6,
      department: "Computer Science"
    });

    const course3 = await Course.create({
      courseName: "Computer Networking",
      courseCode: "CSE203",
      duration: 6,
      department: "Computer Science"
    });

    const course4 = await Course.create({
      courseName: "Backend Development",
      courseCode: "CSE204",
      duration: 6,
      department: "Computer Science"
    });

    console.log("Courses created");

    // -----------------------------
    // STUDENT PROFILE
    // -----------------------------

    const student = await Student.create({
      user: studentUser._id,
      rollNumber: "CSE001",
      course: course1._id,
      year: 2,
      phone: "9876543210"
    });

    console.log("Student profile created");

    // -----------------------------
    // FACULTY PROFILE
    // -----------------------------

    await Faculty.create({
      user: faculty._id,
      employeeId: "FAC001",
      department: "Computer Science",
      subjects: [
        "Java Programming",
        "Database Management Systems"
      ],
      phone: "9876543211"
    });

    console.log("Faculty profile created");

    // -----------------------------
    // ATTENDANCE
    // -----------------------------

    await Attendance.create([
      {
        student: student._id,
        course: course1._id,
        date: new Date("2026-09-01"),
        status: "present",
        markedBy: faculty._id
      },
      {
        student: student._id,
        course: course1._id,
        date: new Date("2026-09-02"),
        status: "absent",
        markedBy: faculty._id
      },
      {
        student: student._id,
        course: course1._id,
        date: new Date("2026-09-03"),
        status: "present",
        markedBy: faculty._id
      },
      {
        student: student._id,
        course: course1._id,
        date: new Date("2026-09-04"),
        status: "absent",
        markedBy: faculty._id
      },
      {
        student: student._id,
        course: course1._id,
        date: new Date("2026-09-05"),
        status: "present",
        markedBy: faculty._id
      },
      {
        student: student._id,
        course: course1._id,
        date: new Date("2026-09-06"),
        status: "present",
        markedBy: faculty._id
      }
    ]);

    console.log("Attendance created");

    // -----------------------------
    // RESULTS
    // -----------------------------

    await Result.create([
      {
        student: student._id,
        course: course1._id,
        subject: "Java Programming",
        marks: 82,
        maxMarks: 100,
        grade: "A"
      },
      {
        student: student._id,
        course: course2._id,
        subject: "Database Management Systems",
        marks: 76,
        maxMarks: 100,
        grade: "B+"
      },
      {
        student: student._id,
        course: course3._id,
        subject: "Computer Networking",
        marks: 88,
        maxMarks: 100,
        grade: "A"
      }
    ]);

    console.log("Results created");

    // -----------------------------
    // NOTICES
    // -----------------------------

    await Notice.create([
      {
        title: "Mid Semester Examination",
        description:
          "Mid semester examinations will begin from 15 October 2026. Students are advised to check the examination schedule.",
        postedBy: hod._id,
        audience: "students"
      },
      {
        title: "Faculty Meeting",
        description:
          "A faculty meeting will be conducted in the seminar hall at 2 PM.",
        postedBy: hod._id,
        audience: "faculty"
      },
      {
        title: "CampusApp Orientation",
        description:
          "Students can use the CampusApp portal to check courses attendance results notices and assignments.",
        postedBy: admin._id,
        audience: "all"
      }
    ]);

    console.log("Notices created");

    // -----------------------------
    // ASSIGNMENTS
    // -----------------------------

    await Assignment.create([
      {
        title: "Java OOP Assignment",
        description:
          "Create a Java program demonstrating inheritance polymorphism and encapsulation.",
        course: course1._id,
        postedBy: faculty._id,
        dueDate: new Date("2026-10-05")
      },
      {
        title: "DBMS SQL Assignment",
        description:
          "Write SQL queries using joins aggregate functions and subqueries.",
        course: course2._id,
        postedBy: faculty._id,
        dueDate: new Date("2026-10-10")
      }
    ]);

    console.log("Assignments created");

    // -----------------------------
    // EVENTS
    // -----------------------------

    await Event.create([
      {
        title: "Tech Fest 2026",
        description:
          "Annual college technical festival with workshops competitions and exhibitions.",
        date: new Date("2026-10-20"),
        venue: "Main Auditorium",
        createdBy: admin._id
      },
      {
        title: "Coding Workshop",
        description:
          "Workshop covering problem solving DSA and competitive programming.",
        date: new Date("2026-10-08"),
        venue: "Computer Lab 1",
        createdBy: faculty._id
      }
    ]);

    console.log("Events created");

    // -----------------------------
    // COMPLAINT
    // -----------------------------

    await Complaint.create({
      title: "WiFi Connectivity Issue",
      description:
        "Internet connectivity is unstable in the computer laboratory.",
      submittedBy: studentUser._id,
      status: "pending"
    });

    console.log("Complaint created");

    // -----------------------------
    // LEAVE REQUEST
    // -----------------------------

    await LeaveRequest.create({
      appliedBy: studentUser._id,
      reason: "Medical leave",
      fromDate: new Date("2026-10-01"),
      toDate: new Date("2026-10-02"),
      status: "pending"
    });

    console.log("Leave request created");

    console.log("\n=================================");
    console.log("SEED DATA CREATED SUCCESSFULLY");
    console.log("=================================");

    console.log("\nLogin Accounts:");
    console.log("Admin   : admin@test.com / admin123");
    console.log("HOD     : hod@test.com / hod123");
    console.log("Faculty : faculty@test.com / faculty123");
    console.log("Student : neha@test.com / test123");

    process.exit(0);

  } catch (error) {
    console.error("SEED ERROR:", error);
    process.exit(1);
  }
};

seedData();