import { useState } from "react";
import "./FeesManagement.css";

export default function FeesManagement() {
  const [fees, setFees] = useState([
    {
      id: 1,
      student: "Pankaj",
      course: "BCA",
      amount: 25000,
      status: "Paid",
    },
  ]);

  const [form, setForm] = useState({
    student: "",
    course: "",
    amount: "",
    status: "",
  });

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveFee = () => {
    if (editId) {
      setFees(
        fees.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        )
      );
      setEditId(null);
    } else {
      setFees([
        ...fees,
        {
          id: Date.now(),
          ...form,
        },
      ]);
    }

    setForm({
      student: "",
      course: "",
      amount: "",
      status: "",
    });
  };

  const editFee = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  const deleteFee = (id) => {
    setFees(fees.filter((item) => item.id !== id));
  };

  return (
    <div className="fees-container">
      <h1>Fees Management</h1>

      <div className="fees-form">
        <input
          type="text"
          name="student"
          placeholder="Student Name"
          value={form.student}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>

        <button onClick={saveFee}>
          {editId ? "Update Fee" : "Add Fee"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {fees.map((item) => (
            <tr key={item.id}>
              <td>{item.student}</td>
              <td>{item.course}</td>
              <td>₹{item.amount}</td>
              <td>{item.status}</td>

              <td>
                <button onClick={() => editFee(item)}>Edit</button>
                <button onClick={() => deleteFee(item.id)}>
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