import React, { useState } from "react";
import dayjs from "dayjs";
import Header from "./components/Header";
import Calendar from "./components/Calendar";
import eventsData from "./data/events.json";
import "./index.css";

function App() {
  const [currentDate, setCurrentDate] = useState(dayjs());

  const handlePrevious = () => setCurrentDate(currentDate.subtract(1, "month"));
  const handleNext = () => setCurrentDate(currentDate.add(1, "month"));

  return (
    <div className="container">
      <Header currentDate={currentDate} onPrevious={handlePrevious} onNext={handleNext} />
      <Calendar currentDate={currentDate} events={eventsData} />
    </div>
  );
}

export default App;
