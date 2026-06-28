import User from "../models/User.js";
import Course from "../models/Course.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

export const createCourse = async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
};