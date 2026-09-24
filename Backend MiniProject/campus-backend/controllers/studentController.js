const Student = require("../models/Student");
const Course = require("../models/Course");

const createStudent = async (req, res) => {
  try {
    const { user, rollNumber, course, year, phone } = req.body;

    if (!user || !rollNumber || !course || !year) {
      return res.status(400).json({ message: "user, rollNumber, course and year are required" });
    }

    const exists = await Student.findOne({ rollNumber });
    if (exists) {
      return res.status(400).json({ message: "Roll number already exists" });
    }

    const student = await Student.create({ user, rollNumber, course, year, phone });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all students
const getStudents = async (req, res) => {
  try {
    const { search, page = 1, limit = 5 } = req.query;

    let query = {};
    if (search) {
      query.rollNumber = { $regex: search, $options: "i" };
    }

    const students = await Student.find(query)
      .populate("user", "name email role")
      .populate("course", "courseName courseCode")
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Student.countDocuments(query);

    res.status(200).json({
      students,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      totalStudents: total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get the currently logged-in student's own profile
const getMyStudentProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user.id })
      .populate("user", "name email role")
      .populate("course", "courseName courseCode");

    if (!student) {
      return res.status(404).json({ message: "Student profile not found for this user" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single student by ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("user", "name email role")
      .populate("course", "courseName courseCode");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a student
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createStudent, getStudents, getStudentById, updateStudent, getMyStudentProfile };
