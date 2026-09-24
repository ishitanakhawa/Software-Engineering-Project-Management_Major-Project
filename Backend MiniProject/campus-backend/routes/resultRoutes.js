const express = require("express");
const router = express.Router();
const {
  addResult,
  getStudentResults,
  updateResult,
} = require("../controllers/resultController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("faculty", "admin", "hod"), addResult);
router.get("/student/:studentId", protect, getStudentResults);
router.put("/:id", protect, authorizeRoles("faculty", "admin", "hod"), updateResult);

module.exports = router;
