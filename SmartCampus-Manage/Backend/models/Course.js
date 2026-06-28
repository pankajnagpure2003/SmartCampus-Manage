import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    duration: {
      type: String // e.g. 3 Years
    }
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);