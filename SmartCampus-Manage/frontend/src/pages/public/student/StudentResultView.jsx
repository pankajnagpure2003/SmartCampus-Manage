import { useEffect, useState } from "react";
import axios from "axios";

export default function StudentResultView() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/results");
      setResults(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-5">
      <h1>Student Results</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {results.map((result) => (
            <tr key={result._id}>
              <td>{result.studentName}</td>
              <td>{result.rollNumber}</td>
              <td>{result.course}</td>
              <td>{result.semester}</td>
              <td>{result.marks}</td>
              <td>{result.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}