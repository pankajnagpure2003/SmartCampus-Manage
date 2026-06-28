import { useState } from "react";
import "./NoticeManagement.css";

export default function NoticeManagement() {
  const [notices, setNotices] = useState([]);

  return (
    <div className="notice-container">
      <h1>Notice Management</h1>

      <button>Upload Notice</button>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {notices.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}