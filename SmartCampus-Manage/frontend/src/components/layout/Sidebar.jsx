import { Link } from "react-router-dom";
//import "../../sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🎓 Campus</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/dashboard/students">Students</Link>
        <Link to="/dashboard/attendance">Attendance</Link>
        <Link to="/dashboard/notices">Notices</Link>
      </nav>
    </div>
  );
}