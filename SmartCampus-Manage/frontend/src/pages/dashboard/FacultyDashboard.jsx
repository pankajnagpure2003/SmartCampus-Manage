import { Link } from "react-router-dom";
import "./FacultyDashboard.css";

export default function FacultyDashboard() {
  return (
    <div className="faculty-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="profile">
          <h3>👨‍🏫 Faculty</h3>
          <p>faculty@gmail.com</p>
        </div>

        <ul>
          <li className="active">📊 Dashboard</li>

          {/* 👇 Attendance Module link added here */}
          <li>
            <Link to="/faculty-dashboard/attendance" className="sidebar-link">
              📅 Attendance
            </Link>
          </li>

          <li>  <Link to="/faculty-dashboard/assignment" className="sidebar-link">
               📝 Assignment
            </Link></li>
          <li>  <Link to="/faculty-dashboard/facultyresultupload" className="sidebar-link">
               📊 Result
            </Link></li>
          <li>📢 Notices</li>
          <li>👤 Profile</li>
        </ul>

        <button className="live-btn">Go Live</button>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* TOP */}
        <div className="topbar">
          <h2>Dashboard</h2>
          <div className="top-actions">
            <button>Edit Lessons</button>
            <button className="add-btn">+ Add Link</button>
          </div>
        </div>

        {/* CARDS */}
        <div className="cards">
          <div className="card">
            <h4>Hours this month</h4>
            <h2>23.6</h2>
            <div className="progress">
              <div style={{ width: "60%" }}></div>
            </div>
          </div>

          <div className="card">
            <h4>Video storage</h4>
            <h2>1.5</h2>
            <div className="progress">
              <div style={{ width: "30%" }}></div>
            </div>
          </div>

          <div className="card">
            <h4>Total courses</h4>
            <h2>45</h2>
            <div className="progress">
              <div style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>

        {/* TABLE + EVENTS */}
        <div className="content">

          {/* TABLE */}
          <div className="table-card">
            <h3>Students</h3>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Pankaj</td>
                  <td>
                    <div className="progress small">
                      <div style={{ width: "80%" }}></div>
                    </div>
                  </td>
                  <td><span className="status active">Active</span></td>
                  <td>02 Dec 2023</td>
                </tr>

                <tr>
                  <td>Hitesh</td>
                  <td>
                    <div className="progress small">
                      <div style={{ width: "50%" }}></div>
                    </div>
                  </td>
                  <td><span className="status offline">Offline</span></td>
                  <td>01 Dec 2023</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* EVENTS */}
          <div className="events">
            <h3>Events</h3>

            <div className="event-card">
              <p>UI Masterclass</p>
              <button>Join</button>
            </div>

            <div className="event-card">
              <p>Learn React</p>
              <button>Join</button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
