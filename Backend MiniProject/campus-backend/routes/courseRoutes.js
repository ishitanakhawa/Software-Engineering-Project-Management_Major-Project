const express = require("express");
const router = express.Router();
const {
  createCourse,
  getCourses,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("admin", "hod"), createCourse);
router.get("/", protect, getCourses);
router.put("/:id", protect, authorizeRoles("admin", "hod"), updateCourse);
router.delete("/:id", protect, authorizeRoles("admin", "hod"), deleteCourse);

module.exports = router;
