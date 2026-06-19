import React, { useState } from "react";
import "./mytasks.css";

function MyTasks({ selectedDate }) {
  const timeSlots = ["1 PM", "2 PM", "3 PM", "4 PM", "5 PM"];
  const [tasks, setTasks] = useState({});

  const addTask = (timeSlot, task) => {
    if (!selectedDate) return; // Ensure a date is selected
    const dateKey = selectedDate.toDateString(); // Use date as a unique key

    const updatedTasks = { ...tasks };
    if (!updatedTasks[dateKey]) updatedTasks[dateKey] = {};
    updatedTasks[dateKey][timeSlot] = task;

    setTasks(updatedTasks);
  };

  const deleteTask = (timeSlot) => {
    if (!selectedDate) return;
    const dateKey = selectedDate.toDateString();

    const updatedTasks = { ...tasks };
    if (updatedTasks[dateKey] && updatedTasks[dateKey][timeSlot]) {
      delete updatedTasks[dateKey][timeSlot];
      if (Object.keys(updatedTasks[dateKey]).length === 0) delete updatedTasks[dateKey];
    }

    setTasks(updatedTasks);
  };

  const renderTimeSlots = () => {
    if (!selectedDate) return <p>Please select a date to view tasks.</p>;

    const dateKey = selectedDate.toDateString();
    return timeSlots.map((timeSlot, index) => (
      <div key={index} className="time-slot">
        <span>{timeSlot}</span>
        {tasks[dateKey]?.[timeSlot] ? (
          <div>
            <span>{tasks[dateKey][timeSlot]}</span>
            <button onClick={() => deleteTask(timeSlot)}>Delete</button>
          </div>
        ) : (
          <div>
            <input
              type="text"
              placeholder="Add a task"
              onKeyDown={(e) => {
                if (e.key === "Enter") addTask(timeSlot, e.target.value.trim());
              }}
            />
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="tasks">
      <h2>{selectedDate ? selectedDate.toDateString() : "No Date Selected"}</h2>
      {renderTimeSlots()}
    </div>
  );
}

export default MyTasks;
