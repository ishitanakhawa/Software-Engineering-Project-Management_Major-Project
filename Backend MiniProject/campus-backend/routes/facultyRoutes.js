const express = require("express");
const router = express.Router();
const {
  createFaculty,
  getFaculty,
  getFacultyById,
  updateFaculty,
  deleteFaculty,
} = require("../controllers/facultyController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeRoles("admin", "hod"), createFaculty);
router.get("/", protect, authorizeRoles("admin", "hod", "faculty"), getFaculty);
router.get("/:id", protect, getFacultyById);
router.put("/:id", protect, authorizeRoles("admin", "hod"), updateFaculty);
router.delete("/:id", protect, authorizeRoles("admin", "hod"), deleteFaculty);

module.exports = router;
