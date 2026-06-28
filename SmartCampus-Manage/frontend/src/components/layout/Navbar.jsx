//import "../../navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">
        🎓 Smart Campus
      </div>

      <div className="nav-links">
        <a className="active">Home</a>
        <a>About</a>
        <a>Features</a>
        <a>Services</a>
        <a>Notices</a>
        <a>Events</a>
        <a>Contact</a>
      </div>

      <button className="login-btn">Login</button>
    </div>
  );
}