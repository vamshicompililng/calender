import React from "react";

function Day({ day, events, isToday }) {
  return (
    <div className={`day ${isToday ? "today" : ""}`}>
      <div><strong>{day}</strong></div>
      {events.map((event, index) => (
        <div
          key={index}
          className="event"
          style={{ backgroundColor: event.color }}
          title={`${event.startTime} - ${event.endTime}`}
        >
          <strong>{event.title}</strong>
          <br />
          <small>{event.startTime} - {event.endTime}</small>
        </div>
      ))}
    </div>
  );
}

export default Day;
