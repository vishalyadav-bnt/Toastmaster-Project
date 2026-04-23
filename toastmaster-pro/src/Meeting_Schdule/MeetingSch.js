import React, { useState } from 'react';

function MeetingSch({ onClose }) {
  const [meetingDate, setMeetingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [theme, setTheme] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');


    const locationPattern = /^[A-Za-z\s]+$/; // Only letters and spaces
    const themePattern = /^[A-Za-z\s]+$/; // Only letters and spaces

    // Validation checks
    if (new Date(meetingDate) < new Date()) {
      setErrorMessage('Meeting date cannot be in the past.');
      return;
    }

    if (startTime >= endTime) {
      setErrorMessage('End time must be later than start time.');
      return;
    }

    if (!location.trim()) {
      setErrorMessage('Location is required.');
      return;
    }

    if (!locationPattern.test(location)) {
      setErrorMessage('Location can only contain letters and spaces.');
      return;
    }

    if (!theme.trim()) {
      setErrorMessage('Theme is required.');
      return;
    }

    if (!themePattern.test(theme)) {
      setErrorMessage('Theme can only contain letters and spaces.');
      return;
    }

    // Submit data to the Spring Boot backend
    try {
      const response = await fetch('http://localhost:8080/api/meeting', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          meetingDate,
          startTime,
          endTime,
          location,
          theme,
        }),
      });

      if (response.ok) {
        alert('Meeting scheduled successfully!');
        // Optionally, clear the form
        setMeetingDate('');
        setStartTime('');
        setEndTime('');
        setLocation('');
        setTheme('');
      } else {
        setErrorMessage('Failed to schedule meeting.');
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred while scheduling the meeting.');
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>Schedule a Meeting</h2>
        
        <form onSubmit={handleSubmit}>
          {errorMessage && <div className="error">{errorMessage}</div>}
          
          <label htmlFor="meeting_date">Meeting Date:</label>
          <input 
            type="date" 
            id="meeting_date" 
            value={meetingDate} 
            onChange={(e) => setMeetingDate(e.target.value)} 
            required 
          />

          <label htmlFor="start_time">Start Time:</label>
          <input 
            type="time" 
            id="start_time" 
            value={startTime} 
            onChange={(e) => setStartTime(e.target.value)} 
            required 
          />

          <label htmlFor="end_time">End Time:</label>
          <input 
            type="time" 
            id="end_time" 
            value={endTime} 
            onChange={(e) => setEndTime(e.target.value)} 
            required 
          />

          <label htmlFor="location">Location:</label>
          <input 
            type="text" 
            id="location" 
            value={location} 
            onChange={(e) => setLocation(e.target.value)} 
            placeholder="Enter location" 
            required 
          />

          <label htmlFor="theme">Theme:</label>
          <input 
            type="text" 
            id="theme" 
            value={theme} 
            onChange={(e) => setTheme(e.target.value)} 
            placeholder="Enter meeting theme" 
            required 
          />

          <input type="submit" value="Submit" />
          <button className="close-button" onClick={onClose} style={{marginTop:'10px'}}>Close</button>
        </form>
      </div>
    </div>
  );
}

export default MeetingSch;
