const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    phone: {
      type: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
