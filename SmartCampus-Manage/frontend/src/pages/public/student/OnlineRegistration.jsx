import { useState } from "react";
import axios from "axios";
import "./OnlineRegistration.css";

export default function OnlineRegistration() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pin: "",
    parentName: "",
    parentMobile: "",
    qualification: "",
    percentage: "",
    course: "",
    branch: "",
    semester: "",
    username: "",
    password: "",
    photo: null,
    marksheet: null,
    terms: false
  });

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;

    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.terms) {
      alert("Please accept terms ❌");
      return;
    }

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      await axios.post(
        "http://localhost:5000/api/student/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("Registration Successful ✅");

    } catch (err) {
      alert("Registration Failed ❌");
    }
  };

  return (
    <div className="reg-container">
      <form className="reg-card" onSubmit={handleSubmit}>

        <h2>🎓 Student Registration</h2>

        {/* BASIC */}
        <div className="grid">
          <input name="name" placeholder="Full Name" onChange={handleChange} required />
          <input type="date" name="dob" onChange={handleChange} required />
          <select name="gender" onChange={handleChange} required>
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <input name="mobile" placeholder="Mobile" onChange={handleChange} required />
          <input name="email" placeholder="Email" onChange={handleChange} required />
        </div>

        {/* ADDRESS */}
        <h3>🏠 Address</h3>
        <div className="grid">
          <input name="address" placeholder="Address" onChange={handleChange} />
          <input name="city" placeholder="City" onChange={handleChange} />
          <input name="state" placeholder="State" onChange={handleChange} />
          <input name="pin" placeholder="PIN Code" onChange={handleChange} />
        </div>

        {/* PARENT */}
        <h3>👨‍👩‍👧 Guardian</h3>
        <div className="grid">
          <input name="parentName" placeholder="Parent Name" onChange={handleChange} />
          <input name="parentMobile" placeholder="Parent Mobile" onChange={handleChange} />
        </div>

        {/* ACADEMIC */}
        <h3>🎓 Academic</h3>
        <div className="grid">
          <input name="qualification" placeholder="Last Qualification" onChange={handleChange} />
          <input name="percentage" placeholder="Percentage" onChange={handleChange} />
        </div>

        {/* COURSE */}
        <h3>📚 Course</h3>
        <div className="grid">
          <input name="course" placeholder="Course" onChange={handleChange} />
          <input name="branch" placeholder="Branch" onChange={handleChange} />
          <input name="semester" placeholder="Semester" onChange={handleChange} />
        </div>

        {/* LOGIN */}
        <h3>🔐 Login</h3>
        <div className="grid">
          <input name="username" placeholder="Username" onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        </div>

        {/* FILE */}
        <h3>📎 Upload</h3>
        <div className="grid">
          <input type="file" name="photo" onChange={handleChange} />
          <input type="file" name="marksheet" onChange={handleChange} />
        </div>

        {/* TERMS */}
        <label className="terms">
          <input type="checkbox" name="terms" onChange={handleChange} />
          Accept Terms & Conditions
        </label>

        <button type="submit">Submit Registration</button>

      </form>
    </div>
  );
}