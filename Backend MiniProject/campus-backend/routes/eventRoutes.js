const express = require("express");
const router = express.Router();
const {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post(
  "/",
  protect,
  authorizeRoles("admin", "faculty", "hod"),
  createEvent,
);
router.get("/", protect, getEvents);
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "faculty", "hod"),
  updateEvent,
);
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "faculty", "hod"),
  deleteEvent,
);

module.exports = router;
