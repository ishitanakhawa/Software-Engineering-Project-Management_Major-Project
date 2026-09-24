const Notice = require("../models/Notice");

const createNotice = async (req, res) => {
  try {
    const { title, description, audience } = req.body;
    const notice = await Notice.create({
      title,
      description,
      audience,
      postedBy: req.user.id,
    });
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getNotices = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === "student") {
      query.audience = { $in: ["all", "students"] };
    } else if (req.user.role === "faculty") {
      query.audience = { $in: ["all", "faculty"] };
    }

    const notices = await Notice.find(query)
      .populate("postedBy", "name role")
      .sort({ createdAt: -1 });

    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.status(200).json({ message: "Notice deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createNotice, getNotices, deleteNotice };
