const express = require("express");
const router = express.Router();
const {
  createAssignment,
  getAssignments,
  deleteAssignment,
} = require("../controllers/assignmentController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("faculty", "admin", "hod"), createAssignment);
router.get("/", protect, getAssignments);
router.delete("/:id", protect, authorizeRoles("faculty", "admin", "hod"), deleteAssignment);

module.exports = router;
