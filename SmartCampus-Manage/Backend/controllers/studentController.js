import Assignment from "../models/Assignment.js";
import Attendance from "../models/Attendance.js";

export const getMyAttendance = async (req, res) => {
  const data = await Attendance.find({ student: req.user.id });
  res.json(data);
};

export const getMyAssignments = async (req, res) => {
  const data = await Assignment.find({ submittedBy: req.user.id });
  res.json(data);
};