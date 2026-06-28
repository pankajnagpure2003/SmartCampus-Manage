import { useEffect, useState } from "react";
import axios from "axios";
import "./Assignment.css";

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/assignment/all")
      .then(res => setAssignments(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="assignment-container">
      <h2>📚 Assignments</h2>

      {assignments.map((a) => (
        <div className="assignment-card" key={a._id}>
          <h3>{a.title}</h3>
          <p>{a.description}</p>
          <p>📅 Due: {new Date(a.dueDate).toLocaleDateString()}</p>

          {a.file && (
            <a
              href={`http://localhost:5000/uploads/${a.file}`}
              target="_blank"
            >
              📎 Download File
            </a>
          )}
        </div>
      ))}
    </div>
  );
}