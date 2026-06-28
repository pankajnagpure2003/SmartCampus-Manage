import { useState } from "react";
import axios from "axios";
import "./Assignment.css";

export default function FacultyAssignment() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    subjectId: "",
    dueDate: "",
    file: null
  });

  const handleChange = (e) => {
    if (e.target.name === "file") {
      setForm({ ...form, file: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach(key => {
      data.append(key, form[key]);
    });

    try {
      await axios.post(
        "http://localhost:5000/api/assignment/create",
        data
      );

      alert("Assignment Uploaded ✅");

    } catch (err) {
      alert("Upload Failed ❌");
    }
  };

  return (
    <div className="assignment-container">
      <h2>📝 Create Assignment</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} />

        <input name="subjectId" placeholder="Subject ID" onChange={handleChange} required />

        <input type="date" name="dueDate" onChange={handleChange} />

        <input type="file" name="file" onChange={handleChange} />

        <button type="submit">Upload Assignment</button>
      </form>
    </div>
  );
}