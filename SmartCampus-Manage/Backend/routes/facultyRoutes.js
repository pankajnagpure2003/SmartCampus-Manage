import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import {
  markAttendance,
  createAssignment
} from "../controllers/facultyController.js";

const router = express.Router();

router.post("/attendance", protect, authorizeRoles("faculty"), markAttendance);
router.post("/assignment", protect, authorizeRoles("faculty"), createAssignment);

export default router;