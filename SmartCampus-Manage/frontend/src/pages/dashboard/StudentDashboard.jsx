import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";   // 👈 Navigation
import "./StudentDashboard.css";

const modules = [
  { title: "Online Registration", icon: "📝", info: "Register for new courses and updates." },
  { title: "Attendance", icon: "📅", info: "Your attendance is 82% this semester." },
  { title: "Exam Schedule", icon: "🧪", info: "Next exam: Java on 15 May." },
  { title: "Grades", icon: "📊", info: "Your average grade is A." },
  { title: "Timetable", icon: "📆", info: "Check your daily schedule." },
  { title: "Courses", icon: "📚", info: "You are enrolled in 5 subjects." },
  { title: "Notices", icon: "📢", info: "New notice: Holiday tomorrow." },
  { title: "Profile", icon: "👤", info: "Update your personal info." }
];

const sliderData = [
  "🎓 Welcome to Smart Campus",
  "📊 Track your performance easily",
  "📅 Stay updated with schedules",
  "🚀 Boost your productivity"
];

export default function StudentDashboard() {
  const [activeModule, setActiveModule] = useState(modules[0]);
  const [slide, setSlide] = useState(0);
  const navigate = useNavigate();   // 👈 Initialize navigate

  // 🔥 Auto Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % sliderData.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // 👉 Common click handler
  const handleModuleClick = (item) => {
  if (item.title === "Online Registration") {
    navigate("/registration");   // 👈 Redirect to registration
  } else if (item.title === "Attendance") {
    navigate("/student-dashboard/attendance");   // 👈 Redirect to attendance
  } else {
    setActiveModule(item);       // 👈 Normal behavior
  }
};


  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🎓 STUDENT-DASHBOARD</h2>

        <ul>
          {modules.map((item, i) => (
            <li
              key={i}
              onClick={() => handleModuleClick(item)}   // 👈 Use handler
              className={activeModule.title === item.title ? "active" : ""}
            >
              {item.icon} {item.title}
            </li>
          ))}
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* 🔥 TOP SLIDER */}
        <div className="slider">
          <h2>{sliderData[slide]}</h2>
        </div>

        {/* CONTENT AREA */}
        <div className="content">

          {/* LEFT GRID */}
          <div className="grid">
            {modules.map((item, index) => (
              <div
                key={index}
                className="card"
                onClick={() => handleModuleClick(item)}   // 👈 Use handler
              >
                <div className="icon">{item.icon}</div>
                <h3>{item.title}</h3>
              </div>
            ))}
          </div>

          {/* RIGHT INFO PANEL */}
          <div className="info-panel">
            <h2>{activeModule.icon} {activeModule.title}</h2>
            <p>{activeModule.info}</p>

            <div className="progress-bar">
              <div className="progress"></div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
