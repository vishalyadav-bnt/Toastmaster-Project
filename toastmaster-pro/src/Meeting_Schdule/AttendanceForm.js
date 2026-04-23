import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2'
// import './AttendanceForm.css'; // Make sure to create this CSS file
import { useAuth } from '../Login&Reg/AuthContext';
function AttendanceForm({ onClose }) {
  const { role, id, setId } = useAuth();
  const [status, setStatus] = useState('present');
  const [absentDetails, setAbsentDetails] = useState({
    date: '',
    reason: ''
  });
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  useEffect(() => {
    // Check if today is the 1st of the month
    const today = new Date();
    if (today.getDate() === today.getDate()) {
      setShowForm(true);
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    if (status === 'absent') {
      if (!absentDetails.date) {
        setErrorMessage('Date absent is required.');
        return;
      }

      if (!absentDetails.reason.trim()) {
        setErrorMessage('Reason for absence is required.');
        return;
      }
    }

    try {
      const response = await fetch('http://localhost:8080/api/member/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status,
          absentDate: status === 'absent' ? absentDetails.date : "available",
          reason: status === 'absent' ? absentDetails.reason : "available",
          user: {
            id: id, // Assuming id is the user ID
            // Provide other user details if needed
          }
        }),
      });
      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || 'Attendance submitted successfully!');
        setStatus('present');
        setAbsentDetails({ date: '', reason: '' });
        Swal.fire("Thank You.....!");
      } else {
        setErrorMessage(data.error || 'Error: Something went wrong');
      }
    } catch (error) {
      setErrorMessage('An error occurred while submitting the form.');
    }
  };


  if (!showForm) {
    return (
      <div className="message-overlay">
       
        <div className="message-container">
        <button className="close-buttonn" onClick={onClose}>×</button>
          <p>This form is available only on the 1st of each month.</p>
        </div>
      </div>
    ); // Display message when it's not the 1st of the month
  }
  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>Attendance Form</h2>
       
        <form onSubmit={handleSubmit}>
          {errorMessage && <div className="error">{errorMessage}</div>}

          <label htmlFor="status">Status:</label>
          <select 
            id="status" 
            value={status} 
            onChange={(e) => setStatus(e.target.value)} 
            required
            style={{margin:5,padding:10,borderRadius:5}}
          >
            <option value="present">Available</option>
            <option value="absent">Not Available</option>
          </select>

          {status === 'absent' && (
            <>
              <label htmlFor="date">Date Absent:</label>
              <input 
                type="date" 
                id="date" 
                value={absentDetails.date} 
                onChange={(e) => setAbsentDetails(prev => ({ ...prev, date: e.target.value }))} 
                required 
              />

              <label htmlFor="reason">Reason for Absence:</label>
              <textarea 
                id="reason" 
                value={absentDetails.reason} 
                onChange={(e) => setAbsentDetails(prev => ({ ...prev, reason: e.target.value }))} 
                placeholder="Enter reason for absence" 
                required 
              />
            </>
          )}
            
          <input type="submit" value="Submit" />
          <button className="close-button" onClick={onClose}>Close</button>
        </form>
      </div>
    </div>
  );
}

export default AttendanceForm;
