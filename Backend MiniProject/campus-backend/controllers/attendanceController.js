const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// Mark attendance (Faculty + HOD)
const markAttendance = async (req, res) => {
  try {
    const { student, course, date, status } = req.body;

    if (!student || !course || !date || !status) {
      return res.status(400).json({ message: "student, course, date and status are required" });
    }

    const attendance = await Attendance.create({
      student,
      course,
      date,
      status,
      markedBy: req.user.id,
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get one student's attendance history
const getStudentAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ student: req.params.studentId })
      .populate("course", "courseName courseCode")
      .sort({ date: -1 });

    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Aggregation: attendance percentage per student
const getAttendancePercentage = async (req, res) => {
  try {
    const result = await Attendance.aggregate([
      {
        $group: {
          _id: "$student",
          totalClasses: { $sum: 1 },
          presentCount: {
            $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] },
          },
        },
      },
      {
        $project: {
          totalClasses: 1,
          presentCount: 1,
          percentage: {
            $multiply: [{ $divide: ["$presentCount", "$totalClasses"] }, 100],
          },
        },
      },
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "_id",
          as: "studentInfo",
        },
      },
      { $unwind: "$studentInfo" },
    ]);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// At-risk students (attendance below 75%)
const getAtRiskStudents = async (req, res) => {
  try {
    const result = await Attendance.aggregate([
      {
        $group: {
          _id: "$student",
          totalClasses: { $sum: 1 },
          presentCount: {
            $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] },
          },
        },
      },
      {
        $project: {
          totalClasses: 1,
          presentCount: 1,
          percentage: {
            $multiply: [{ $divide: ["$presentCount", "$totalClasses"] }, 100],
          },
        },
      },
      {
        $match: { percentage: { $lt: 75 } },
      },
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "_id",
          as: "studentInfo",
        },
      },
      { $unwind: "$studentInfo" },
    ]);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  markAttendance,
  getStudentAttendance,
  getAttendancePercentage,
  getAtRiskStudents,
};
