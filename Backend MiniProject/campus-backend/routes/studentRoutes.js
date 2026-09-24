const express = require("express");
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  getMyStudentProfile,
} = require("../controllers/studentController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("admin", "hod"), createStudent);
router.get("/", protect, authorizeRoles("admin", "hod", "faculty"), getStudents);
router.get("/me", protect, getMyStudentProfile);
router.get("/:id", protect, getStudentById);
router.put("/:id", protect, authorizeRoles("admin", "hod"), updateStudent);

module.exports = router;
