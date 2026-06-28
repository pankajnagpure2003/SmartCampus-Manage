import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// Get All Students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Add Student
router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// Delete Student
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Update Student
router.put("/:id", async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

export default router;