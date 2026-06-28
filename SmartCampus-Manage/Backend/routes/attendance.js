import express from "express";
import Attendance from "../models/Attendance.js"; // ✅ FIXED

const router = express.Router();

// ✅ MARK ATTENDANCE
router.post("/mark", async (req, res) => {
  try {
    const { studentId, subjectId, date, status } = req.body;

    // validation
    if (!studentId || !subjectId || !status) {
      return res.status(400).json({ message: "All fields required ❌" });
    }

    const attendance = await Attendance.create({
      studentId,
      subjectId,
      date,
      status
    });

    res.status(201).json({
      message: "Attendance marked successfully ✅",
      attendance
    });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ GET STUDENT ATTENDANCE
router.get("/student/:id", async (req, res) => {
  try {
    const records = await Attendance
      .find({ studentId: req.params.id })
      .populate("subjectId");

    res.json(records);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;