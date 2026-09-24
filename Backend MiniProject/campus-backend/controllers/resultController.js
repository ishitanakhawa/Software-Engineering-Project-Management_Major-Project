const Result = require("../models/Result");

const addResult = async (req, res) => {
  try {
    const { student, course, subject, marks, maxMarks, grade } = req.body;

    if (!student || !course || !subject || marks === undefined || !grade) {
      return res.status(400).json({ message: "student, course, subject, marks and grade are required" });
    }

    if (marks < 0 || marks > maxMarks) {
      return res.status(400).json({ message: `marks must be between 0 and ${maxMarks}` });
    }

    const result = await Result.create({ student, course, subject, marks, maxMarks, grade });
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentResults = async (req, res) => {
  try {
    const results = await Result.find({
      student: req.params.studentId,
    }).populate("course", "courseName courseCode");
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!result) return res.status(404).json({ message: "Result not found" });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addResult, getStudentResults, updateResult };
