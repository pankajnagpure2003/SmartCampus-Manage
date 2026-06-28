import { useState } from "react";
import "./ResultManagement.css";

export default function ResultManagement() {
  const [results, setResults] = useState([]);

  return (
    <div className="result-container">
      <h1>Result Management</h1>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {results.map((item) => (
            <tr key={item.id}>
              <td>{item.student}</td>
              <td>{item.course}</td>
              <td>{item.marks}</td>
              <td>{item.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}