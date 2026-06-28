import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    // ✅ FIXED (string, not ObjectId)
    code: {
      type: String,
      required: true,
      unique: true
    },

    course: {
      type: String,
      required: true
    },

    semester: {
      type: Number,
      required: true
    },

    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Subject", subjectSchema);