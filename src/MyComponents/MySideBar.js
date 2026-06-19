import React, { useState } from "react";
import "./mysidebar.css";

function MySideBar() {
  const [birthdays, setBirthdays] = useState(["Alice - Dec 10", "Bob - Dec 15"]);
  const [holidays, setHolidays] = useState(["Christmas - Dec 25"]);
  const [newBirthday, setNewBirthday] = useState("");
  const [newBirthDate, setNewBirthDate] = useState("");
  const [newHoliday, setNewHoliday] = useState("");
  const [newHolidayDate, setNewHolidayDate] = useState("");

  const addBirthday = () => {
    if (newBirthday && newBirthDate) {
      setBirthdays([...birthdays, `${newBirthday} - ${newBirthDate}`]);
      setNewBirthday("");
      setNewBirthDate("");
    }
  };

  const addHoliday = () => {
    if (newHoliday && newHolidayDate) {
      setHolidays([...holidays, `${newHoliday} - ${newHolidayDate}`]);
      setNewHoliday("");
      setNewHolidayDate("");
    }
  };

  return (
    <div className="sidebar">
      <h3>Birthdays</h3>
      <ul>
        {birthdays.map((birthday, index) => (
          <li key={index}>{birthday}</li>
        ))}
      </ul>
      <div>
        <input
          type="text"
          placeholder="Enter name"
          value={newBirthday}
          onChange={(e) => setNewBirthday(e.target.value)}
        />
        <input
          type="date"
          value={newBirthDate}
          onChange={(e) => setNewBirthDate(e.target.value)}
        />
        <button onClick={addBirthday}>Add Birthday</button>
      </div>

      <h3>Holidays</h3>
      <ul>
        {holidays.map((holiday, index) => (
          <li key={index}>{holiday}</li>
        ))}
      </ul>
      <div>
        <input
          type="text"
          placeholder="Enter holiday"
          value={newHoliday}
          onChange={(e) => setNewHoliday(e.target.value)}
        />
        <input
          type="date"
          value={newHolidayDate}
          onChange={(e) => setNewHolidayDate(e.target.value)}
        />
        <button onClick={addHoliday}>Add Holiday</button>
      </div>
    </div>
  );
}

export default MySideBar;
