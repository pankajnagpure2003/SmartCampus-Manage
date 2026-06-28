import { useState } from "react";
import "./EventManagement.css";

export default function EventManagement() {
  const [events, setEvents] = useState([]);

  return (
    <div className="event-container">
      <h1>Event Management</h1>

      <button>Create Event</button>

      <div className="event-grid">
        {events.map((item) => (
          <div className="event-card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}