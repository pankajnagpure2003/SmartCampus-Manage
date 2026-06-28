import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❌ Validation
    if (!form.role) {
      alert("Please select role ❌");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      // ✅ Save data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const role = res.data.user.role;

      alert("Login Success ✅");

      // ✅ ROLE BASED REDIRECT
      if (role === "student") {
        navigate("/student-dashboard");
      } 
      else if (role === "faculty") {
        navigate("/faculty-dashboard");
      } 
      else if (role === "admin") {
        navigate("/admin-dashboard");
      }

    } catch (err) {
      alert(err.response?.data?.message || "Invalid Credentials ❌");
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-card">
        <h2>Login 🚀</h2>

        {/* EMAIL */}
        <input
          name="email"
          type="email"
          placeholder="Email"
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

        {/* 🔥 ROLE SELECT */}
        <select name="role" onChange={handleChange} required>
          <option value="">Select Role</option>
          <option value="student">🎓 Student</option>
          <option value="faculty">👨‍🏫 Faculty</option>
          <option value="admin">🛠 Admin</option>
        </select>

        {/* BUTTON */}
        <button type="submit">Login</button>

        <div className="extra">
          Don't have an account? <a href="/register">Register</a>
        </div>
      </form>
    </div>
  );
}