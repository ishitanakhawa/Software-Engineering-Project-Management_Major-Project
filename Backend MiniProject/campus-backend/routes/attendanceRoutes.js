const express = require("express");
const router = express.Router();
const {
  markAttendance,
  getStudentAttendance,
  getAttendancePercentage,
  getAtRiskStudents,
} = require("../controllers/attendanceController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("faculty", "hod"), markAttendance);
router.get("/student/:studentId", protect, getStudentAttendance);
router.get("/percentage", protect, authorizeRoles("faculty", "admin", "hod"), getAttendancePercentage);
router.get("/at-risk", protect, authorizeRoles("faculty", "admin", "hod"), getAtRiskStudents);

module.exports = router;
