import React, { useState } from "react";
import "./mycalendar.css";

function MyCalendar({ onDateSelect }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = new Date();

  const currentDay = today.getDate();
  const currentMonthIndex = today.getMonth();
  const currentYear = today.getFullYear();

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)));
  };

  const renderDays = () => {
    const days = [];
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);

    while (date.getMonth() === currentMonth.getMonth()) {
      days.push({
        date: date.getDate(),
        dayName: date.toLocaleString("default", { weekday: "short" }),
        fullDate: new Date(date), // Include the full date for comparison
      });

      date.setDate(date.getDate() + 1);
    }

    return days.map((dayObj, index) => {
      const isCurrentDate =
        dayObj.date === currentDay &&
        currentMonth.getMonth() === currentMonthIndex &&
        currentMonth.getFullYear() === currentYear;

      return (
        <div
          key={index}
          className={`day ${isCurrentDate ? "current-day" : ""}`}
          onClick={() => onDateSelect(dayObj.fullDate)} // Pass the selected date to the parent
        >
          {dayObj.date} - {dayObj.dayName}
        </div>
      );
    });
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button onClick={prevMonth}>◀</button>
        <h3>
          {currentMonth.toLocaleString("default", { month: "long", year: "numeric" })}
        </h3>
        <button onClick={nextMonth}>▶</button>
      </div>
      <div className="calendar-days">{renderDays()}</div>
    </div>
  );
}

export default MyCalendar;
