import { useState } from "react";
import axios from "axios";
import "./Register.css"; // same CSS use kar sakte ho

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
    dob: "",
    role: "student"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔐 Password match validation
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      alert("Registered Successfully ✅");
      console.log(res.data);

    } catch (err) {
      alert("Registration Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      
      <form onSubmit={handleSubmit} className="auth-card">
        <h2>Create Account 🚀</h2>

        {/* NAME */}
        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        {/* EMAIL */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        {/* MOBILE */}
        <input
          name="mobile"
          type="tel"
          placeholder="Mobile Number"
          onChange={handleChange}
          required
        />

        {/* PASSWORD */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        {/* CONFIRM PASSWORD */}
        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          onChange={handleChange}
          required
        />

        {/* GENDER */}
        <select name="gender" onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="male">👨 Male</option>
          <option value="female">👩 Female</option>
          <option value="other">⚧ Other</option>
        </select>

        {/* DOB */}
        <input
          name="dob"
          type="date"
          onChange={handleChange}
          required
        />

        {/* ROLE */}
        <select name="role" onChange={handleChange}>
          <option value="student">🎓 Student</option>
          <option value="faculty">👨‍🏫 Faculty</option>
          <option value="admin">🛠 Admin</option>
        </select>

        {/* BUTTON */}
        <button type="submit">Register</button>

        <div className="extra">
          Already have an account? <a href="/login">Login</a>
        </div>
      </form>

    </div>
  );
}