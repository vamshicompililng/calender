import React from "react";
import dayjs from "dayjs";
import Day from "./Day";

function Calendar({ currentDate, events }) {
  const startOfMonth = currentDate.startOf("month");
  const startDay = startOfMonth.day(); // 0 (Sunday) to 6 (Saturday)
  const daysInMonth = currentDate.daysInMonth();

  const calendarDays = [];

  // Fill initial empty slots
  for (let i = 0; i < startDay; i++) {
    calendarDays.push(<div key={`empty-${i}`}></div>);
  }

  // Fill actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const fullDate = currentDate.date(day).format("YYYY-MM-DD");
    const dayEvents = events.filter((event) => event.date === fullDate);
    const isToday = fullDate === dayjs().format("YYYY-MM-DD");

    calendarDays.push(
      <Day key={day} day={day} events={dayEvents} isToday={isToday} />
    );
  }

  return (
    <div className="calendar">
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
        <div key={d} style={{ fontWeight: "bold", textAlign: "center" }}>{d}</div>
      ))}
      {calendarDays}
    </div>
  );
}

export default Calendar;
