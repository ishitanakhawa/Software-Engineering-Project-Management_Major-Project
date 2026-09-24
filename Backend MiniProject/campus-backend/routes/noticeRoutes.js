const express = require("express");
const router = express.Router();
const {
  createNotice,
  getNotices,
  deleteNotice,
} = require("../controllers/noticeController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post(
  "/",
  protect,
  authorizeRoles("admin", "faculty", "hod"),
  createNotice,
);
router.get("/", protect, getNotices);
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "faculty", "hod"),
  deleteNotice,
);

module.exports = router;
