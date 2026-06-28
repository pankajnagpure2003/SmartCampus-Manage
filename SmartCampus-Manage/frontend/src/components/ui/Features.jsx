//import "../../features.css";

const features = [
  "Student Portal",
  "Faculty Portal",
  "Attendance",
  "Examinations",
  "Notices",
  "Fee Management"
];

export default function Features() {
  return (
    <div className="features">
      {features.map((f, i) => (
        <div className="card" key={i}>
          <h3>{f}</h3>
          <p>Manage everything easily and efficiently</p>
        </div>
      ))}
    </div>
  );
}