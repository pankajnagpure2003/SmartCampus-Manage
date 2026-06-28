//import Sidebar from "../../Sidebar";
//import Topbar from "../../Topbar";
//import "../../layout.css";

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="main">
        <Topbar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
