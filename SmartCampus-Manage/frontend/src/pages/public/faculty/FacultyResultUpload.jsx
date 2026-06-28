import { useState } from "react";
import axios from "axios";

export default function FacultyResultUpload() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    course: "",
    semester: "",
    marks: "",
    grade: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/results", formData);
      alert("Result Uploaded Successfully");

      setFormData({
        studentName: "",
        rollNumber: "",
        course: "",
        semester: "",
        marks: "",
        grade: ""
      });
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  return (
    <div className="p-5">
      <h1>Faculty Result Upload</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={formData.studentName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="rollNumber"
          placeholder="Roll Number"
          value={formData.rollNumber}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
        />

        <input
          type="text"
          name="semester"
          placeholder="Semester"
          value={formData.semester}
          onChange={handleChange}
        />

        <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={formData.marks}
          onChange={handleChange}
        />

        <input
          type="text"
          name="grade"
          placeholder="Grade"
          value={formData.grade}
          onChange={handleChange}
        />

        <button type="submit">Upload Result</button>
      </form>
    </div>
  );
}