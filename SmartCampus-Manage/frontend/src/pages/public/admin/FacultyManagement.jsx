import { useState } from "react";
import "./FacultyManagement.css";

export default function FacultyManagement() {
  const [faculty, setFaculty] = useState([
    {
      id: 1,
      name: "Rahul Sir",
      email: "rahul@gmail.com",
      subject: "MERN Stack",
      salary: 50000,
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    salary: "",
  });

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addFaculty = () => {
    if (editId) {
      setFaculty(
        faculty.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        )
      );

      setEditId(null);
    } else {
      const newFaculty = {
        id: Date.now(),
        ...form,
      };

      setFaculty([...faculty, newFaculty]);
    }

    setForm({
      name: "",
      email: "",
      subject: "",
      salary: "",
    });
  };

  const deleteFaculty = (id) => {
    setFaculty(faculty.filter((item) => item.id !== id));
  };

  const editFaculty = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  return (
    <div className="faculty-container">
      <h1>Faculty Management</h1>

      <div className="faculty-form">
        <input
          type="text"
          name="name"
          placeholder="Faculty Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Faculty Email"
          value={form.email}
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
          type="number"
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
        />

        <button onClick={addFaculty}>
          {editId ? "Update Faculty" : "Add Faculty"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {faculty.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.subject}</td>
              <td>₹{item.salary}</td>

              <td>
                <button onClick={() => editFaculty(item)}>Edit</button>

                <button onClick={() => deleteFaculty(item.id)}>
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