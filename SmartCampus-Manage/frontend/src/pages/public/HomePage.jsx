import { useState, useEffect } from "react";   // ✅ FIXED
import "./HomePage.css";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import logo from "../../assets/logoSPUA.png";
import img1 from "../../assets/banner2.png";
import img2 from "../../assets/banner5.png";
import img3 from "../../assets/banner2.png";
import img4 from "../../assets/banner5.png";
import img5 from "../../assets/banner2.png";
import img6 from "../../assets/banner5.png";
import img7 from "../../assets/banner2.png";

const images = [img1, img2, img3, img4, img5, img6, img7];

export default function Hero() {
  const [current, setCurrent] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, 3000);

  return () => clearInterval(interval);
}, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };
  return (
    <div>
      {/* 🔝 NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="SPU Logo" />
        </div>

        <h1>Smart Campus Management System</h1>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Features</li>
          <li>Services</li>
          <li>Notices</li>
          <li>Events</li>
          <li>Contact</li>
        </ul>

        <div>
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>
      </nav>

      {/* 🌟 HERO */}
      <section className="hero">
        <div className="hero-content">
          <h2>Welcome to</h2>
          <h1>
            Smart Campus <br />
            <span>Management System</span>
          </h1>

          <p>
            An integrated platform to simplify campus operations,
            enhance communication, and deliver a smarter experience
            for students, faculty, and administrators.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Campus</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>
<div className="hero-image">
  {images.map((img, index) => (
    <img
      key={index}
      src={img}
      alt="Campus"
      className={index === current ? "slide active" : "slide"}
    />
  ))}
</div>

        <div className="hero-overlay"></div>
      </section>

      {/* 🧩 FEATURES */}
      <section className="features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div>
            <h3>🎓 Student Portal</h3>
            <p>Access courses, results, timetable and more.</p>
          </div>

          <div>
            <h3>👨‍🏫 Faculty Portal</h3>
            <p>Manage classes, attendance, and student performance.</p>
          </div>

          <div>
            <h3>📄 Attendance</h3>
            <p>Mark and track attendance easily and efficiently.</p>
          </div>

          <div>
            <h3>📅 Examinations</h3>
            <p>Manage exams, schedules, and results seamlessly.</p>
          </div>

          <div>
            <h3>📢 Notices</h3>
            <p>Stay updated with important announcements.</p>
          </div>

          <div>
            <h3>💳 Fee Management</h3>
            <p>View fee structure, make payments and receipts.</p>
          </div>
        </div>
      </section>

      {/* 📊 STATS */}
      <section className="stats">
        <div className="stat-card">
          <h2>🎓 000+</h2>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h2>👥 000+</h2>
          <p>Faculty</p>
        </div>

        <div className="stat-card">
          <h2>🏫 00+</h2>
          <p>Departments</p>
        </div>

        <div className="stat-card">
          <h2>📚 000+</h2>
          <p>Courses</p>
        </div>
      </section>

      {/* 🔻 FOOTER */}
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-about">
            <h2>Sardar Patel University</h2>
            <p>Empowering Education. Connecting Campus.</p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Features</li>
              <li>Notices</li>
              <li>Events</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>📍 Balaghat, Madhya Pradesh, India</p>
            <p>📞 +91-9876543210</p>
            <p>✉️ info@spu.ac.in</p>
          </div>

          <div className="footer-social">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#">🌐 Facebook</a>
              <a href="#">📸 Instagram</a>
              <a href="#">💼 LinkedIn</a>
              <a href="#">▶️ YouTube</a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Smart Campus Management System | All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
}