import { useEffect, useState } from "react";
import axios from "axios";
import "./StudentAttendence.css";

export default function StudentAttendance({ studentId }) {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    axios.get(`/api/attendance/student/${studentId}`)
      .then((res) => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.attendance || [];
        setAttendance(data);
      })
      .catch((err) => {
        console.error("Error fetching attendance:", err);
        setAttendance([]);
      });
  }, [studentId]);

  const calculatePercentage = (records) => {
    if (!records || records.length === 0) return 0;
    const presentCount = records.filter(r => r.status === "Present").length;
    return Math.round((presentCount / records.length) * 100);
  };

  return (
    <div className="attendance-container">
      <h2>📅 My Attendance</h2>

      {attendance.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <>
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record._id}>
                  <td>{record.subjectId?.name || "N/A"}</td>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td>
                    <span className={record.status === "Present" ? "status-present" : "status-absent"}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Percentage Bar */}
          <div className="percentage-section">
            <h3>Overall Attendance</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${calculatePercentage(attendance)}%` }}
              >
                {calculatePercentage(attendance)}%
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
