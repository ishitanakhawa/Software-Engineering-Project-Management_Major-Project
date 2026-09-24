const express = require("express");
const router = express.Router();
const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require("../controllers/leaveController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, applyLeave);
router.get("/my", protect, getMyLeaves);
router.get("/", protect, authorizeRoles("admin", "hod"), getAllLeaves);
router.put(
  "/:id/status",
  protect,
  authorizeRoles("admin", "hod"),
  updateLeaveStatus,
);

module.exports = router;
