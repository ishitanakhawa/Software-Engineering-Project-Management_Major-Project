const express = require("express");
const router = express.Router();
const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
} = require("../controllers/complaintController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, createComplaint);
router.get("/my", protect, getMyComplaints);
router.get("/", protect, authorizeRoles("admin", "hod"), getAllComplaints);
router.put(
  "/:id/status",
  protect,
  authorizeRoles("admin", "hod"),
  updateComplaintStatus,
);

module.exports = router;
