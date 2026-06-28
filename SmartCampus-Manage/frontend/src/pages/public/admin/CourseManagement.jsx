import { useState } from "react";
import "./CourseManagement.css";

export default function CourseManagement() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      course: "BCA",
      semester: "6",
      subject: "React JS",
      faculty: "Rahul Sir",
    },
  ]);

  const [form, setForm] = useState({
    course: "",
    semester: "",
    subject: "",
    faculty: "",
  });

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addCourse = () => {
    if (editId) {
      setCourses(
        courses.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        )
      );

      setEditId(null);
    } else {
      const newCourse = {
        id: Date.now(),
        ...form,
      };

      setCourses([...courses, newCourse]);
    }

    setForm({
      course: "",
      semester: "",
      subject: "",
      faculty: "",
    });
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((item) => item.id !== id));
  };

  const editCourse = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  return (
    <div className="course-container">
      <h1>Course Management</h1>

      <div className="course-form">
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />

        <input
          type="text"
          name="semester"
          placeholder="Semester"
          value={form.semester}
          onChange={handleChange}
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
        />

        <input
          type="text"
          name="faculty"
          placeholder="Assign Faculty"
          value={form.faculty}
          onChange={handleChange}
        />

        <button onClick={addCourse}>
          {editId ? "Update Course" : "Add Course"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Semester</th>
            <th>Subject</th>
            <th>Faculty</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((item) => (
            <tr key={item.id}>
              <td>{item.course}</td>
              <td>{item.semester}</td>
              <td>{item.subject}</td>
              <td>{item.faculty}</td>

              <td>
                <button onClick={() => editCourse(item)}>Edit</button>

                <button onClick={() => deleteCourse(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}