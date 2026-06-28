import { useState } from "react";
import "./ExamManagement.css";

export default function ExamManagement() {
  const [exams, setExams] = useState([]);

  return (
    <div className="exam-container">
      <h1>Exam Management</h1>

      <table>
        <thead>
          <tr>
            <th>Exam</th>
            <th>Date</th>
            <th>Semester</th>
          </tr>
        </thead>

        <tbody>
          {exams.map((item) => (
            <tr key={item.id}>
              <td>{item.exam}</td>
              <td>{item.date}</td>
              <td>{item.semester}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}