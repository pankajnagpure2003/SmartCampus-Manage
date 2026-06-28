import Attendance from "../models/Attendance.js";
import Assignment from "../models/Assignment.js";

export const markAttendance = async (req, res) => {
  const attendance = await Attendance.create(req.body);
  res.json(attendance);
};

export const createAssignment = async (req, res) => {
  const assignment = await Assignment.create(req.body);
  res.json(assignment);
};