import express from "express";
import Subject from "../models/Subject.js";

const router = express.Router();

// CREATE SUBJECT
router.post("/create", async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL SUBJECTS
router.get("/", async (req, res) => {
  const subjects = await Subject.find().populate("faculty");
  res.json(subjects);
});

export default router;