import React, { useState } from "react";
import MyCalendar from "./MyComponents/MyCalendar";
import MySideBar from "./MyComponents/MySideBar";
import MyTasks from "./MyComponents/MyTasks";
import "./App.css";

function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <div className="app">
      <div className="left-panel">
        <MyCalendar onDateSelect={(date) => setSelectedDate(date)} />
      </div>

      <div className="rendersidebar">
        <MySideBar />
      </div>

      <div className="main-content">
        <MyTasks selectedDate={selectedDate} />
      </div>
    </div>
  );
}

export default App;
