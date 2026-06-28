import { BrowserRouter, Routes, Route } from "react-router-dom";
   //import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/public/HomePage";

// ✅ Auth pages 
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// ✅ Dashboards
import StudentDashboard from "./pages/dashboard/StudentDashboard"; // ✅ ADD
import FacultyDashboard from "./pages/dashboard/FacultyDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import FacultyAttendance from "./pages/public/faculty/FacultyAttendence";
import StudentAttendance from "./pages/public/student/StudentAttendence";
import FacultyAssignment from "./pages/public/faculty/FacultyAssignment";
import StudentAssignment from "./pages/public/student/StudentAssignment";
import FacultyResultUpload from "./pages/public/faculty/FacultyResultUpload";
import StudentResultView from "./pages/public/student/StudentResultView";
import UserManagement from "./pages/public/admin/UserManagement";
import FacultyManagement from "./pages/public/admin/FacultyManagement";
import CourseManagement from "./pages/public/admin/CourseManagement";
import FeesManagement from "./pages/public/admin/FeesManagement";
import ExamManagement from "./pages/public/admin/ExamManagement";
import ResultManagement from "./pages/public/admin/ResultManagement";
import EventManagement from "./pages/public/admin/EventManagement";

// ✅ Student module
import OnlineRegistration from "./pages/public/student/OnlineRegistration";  // 👈 Added

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 Public */}
        <Route path="/" element={<HomePage />} />

        {/* 🔐 Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
     
    
       

        {/* 📊 Dashboard */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/registration" element={<OnlineRegistration />} />
          <Route path="/admin-dashboard/usermanagement" element={<UserManagement />} />
          <Route path="/admin-dashboard/facultymanagement" element={<FacultyManagement />} />
          <Route path="/admin-dashboard/coursemanagement" element={<CourseManagement />} />
          <Route path="/admin-dashboard/feesmanagement" element={<FeesManagement />} />
          <Route path="/admin-dashboard/exammanagement" element={<ExamManagement />} />
          <Route path="/admin-dashboard/Resultmanagement" element={<ResultManagement />} />
          <Route path="/admin-dashboard/eventmanagement" element={<EventManagement />} />
        <Route path="/faculty-dashboard/attendance" element={<FacultyAttendance />} />
        <Route path="/faculty-dashboard/assignment" element={<FacultyAssignment />} />
        <Route path="/faculty-dashboard/facultyresultupload" element={<FacultyResultUpload />} />
        <Route path="/student-dashboard/attendance" element={<StudentAttendance />} />
        <Route path="/student-dashboard/studentresultview" element={<StudentResultView />} />
        <Route path="/student-dashboard/assignment" element={<StudentAssignment />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;