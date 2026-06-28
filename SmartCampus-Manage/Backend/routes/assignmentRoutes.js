import express from "express";
import multer from "multer";
import Assignment from "../models/Assignment.js";

const router = express.Router();

// 📁 FILE UPLOAD CONFIG
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });


// ✅ FACULTY CREATE ASSIGNMENT
router.post("/create", upload.single("file"), async (req, res) => {
  try {
    const { title, description, subjectId, dueDate } = req.body;

    const assignment = await Assignment.create({
      title,
      description,
      subjectId,
      dueDate,
      file: req.file?.filename,
      createdBy: "FACULTY_ID" // later JWT se
    });

    res.json({ message: "Assignment Created ✅", assignment });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ STUDENT GET ASSIGNMENTS
router.get("/all", async (req, res) => {
  try {
    const assignments = await Assignment
      .find()
      .populate("subjectId");

    res.json(assignments);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;