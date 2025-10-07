import React, { useState } from 'react';
import './Weeky.css'; // CSS file we'll create

function Weekyday() {
  
  const [selectedDate, setSelectedDate] = useState('');
  const [weekday, setWeekday] = useState('');

 
  const handleChange = (e) => {
    const dateStr = e.target.value;     
    setSelectedDate(dateStr);           

    const date = new Date(dateStr);     
    const day = date.toLocaleDateString('en-US', { weekday: 'long' }); 
    setWeekday(day);                   
  };

  return (
    <div className="container">
      <h2>Select a date to find the weekday</h2>
      <input type="date" value={selectedDate} onChange={handleChange} className="date-input" />
      {weekday && <p className="result">The day is: <strong>{weekday}</strong></p>}
    </div>
  );
}

export default Weekyday;
