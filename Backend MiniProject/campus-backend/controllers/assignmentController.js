const Assignment = require("../models/Assignment");

const createAssignment = async (req, res) => {
  try {
    const { title, description, course, dueDate } = req.body;
    const assignment = await Assignment.create({
      title,
      description,
      course,
      dueDate,
      postedBy: req.user.id,
    });
    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("course", "courseName courseCode")
      .populate("postedBy", "name")
      .sort({ dueDate: 1 });

    res.status(200).json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);
    if (!assignment)
      return res.status(404).json({ message: "Assignment not found" });
    res.status(200).json({ message: "Assignment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createAssignment, getAssignments, deleteAssignment };
