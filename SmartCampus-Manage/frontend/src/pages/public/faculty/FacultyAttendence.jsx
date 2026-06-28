import { useState } from "react";
import axios from "axios";
import "./Attendence.css";

export default function FacultyAttendance() {
  const [studentId, setStudentId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [status, setStatus] = useState("Present");

  const markAttendance = async () => {
    try {
     await axios.post(
  "http://localhost:5000/api/attendance/mark",
  {
    studentId,
    subjectId,
    date: new Date(),
    status
  }
);
      alert("✅ Attendance Marked Successfully!");
      setStudentId("");
      setSubjectId("");
      setStatus("Present");
    } catch (err) {
      console.error("Error marking attendance:", err);
      alert("❌ Failed to mark attendance");
    }
  };

  return (
    <div className="attendance-container">
      <h2>📅 Mark Attendance</h2>

      <div className="form-group">
        <label>Student ID</label>
        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter Student ID"
        />
      </div>

      <div className="form-group">
        <label>Subject ID</label>
        <input
          type="text"
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          placeholder="Enter Subject ID"
        />
      </div>

      <div className="form-group">
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Present">Present ✅</option>
          <option value="Absent">Absent ❌</option>
        </select>
      </div>

      <button className="submit-btn" onClick={markAttendance}>
        Submit Attendance
      </button>
    </div>
  );
}
