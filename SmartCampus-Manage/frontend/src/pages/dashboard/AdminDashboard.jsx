import "./AdminDashboard.css";

export default function AdminDashboard() {
  return (
    <div className="admin-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="logo">
          <h2>🎓 AdminS</h2>
          <p>Admin Panel</p>
        </div>

     <ul>
  <li>📊 Dashboard</li>
 <li>  <Link to="/admin-dashboard/usermanagement" className="sidebar-link">
               👨‍🎓 Student
            </Link></li>
  <li>👨‍🏫 Faculty</li>
  <li>📚 Courses</li>
  <li>💳 Fees</li>
  <li>📝 Exams</li>
  <li>📈 Results</li>
  <li>📅 Events</li>
  <li>📢 Notices</li>
  <li>⚙ Settings</li>
</ul>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* TOPBAR */}
        <div className="topbar">
          <h2>Events</h2>

          <div className="top-actions">
            <input type="text" placeholder="Search here..." />
            <button className="btn">+ New Event</button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="content">

          {/* CALENDAR */}
          <div className="calendar">

            <div className="calendar-header">
              <h3>December 2024</h3>
              <div>
                <button>{"<"}</button>
                <button>{">"}</button>
              </div>
            </div>

            <div className="days">
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div className="dates">
              {[...Array(31)].map((_, i) => (
                <div key={i} className="date">
                  {i + 1}
                </div>
              ))}
            </div>

          </div>

          {/* EVENT PANEL */}
          <div className="events">

            <h3>Event List</h3>

            <div className="event-card">
              <h4>📽 Movie Night</h4>
              <p>10:00 AM - 12:00 PM</p>
              <span>₹0</span>
            </div>

            <div className="event-card">
              <h4>🏃 Sports Day</h4>
              <p>09:00 AM</p>
              <span>₹50</span>
            </div>

            <div className="event-card">
              <h4>🎓 Seminar</h4>
              <p>02:00 PM</p>
              <span>Free</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}