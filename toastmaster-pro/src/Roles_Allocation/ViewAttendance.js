import React, { useState, useEffect } from 'react';

function ViewAttendance({ onClose }) {
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]); // State for filtered meetings
  const [searchQuery, setSearchQuery] = useState(''); // State for search query
  const [error, setError] = useState('');
  const [showAttendance, setShowAttendance] = useState(false); // State to control Attendance List visibility
  const [selectedMeetingId, setSelectedMeetingId] = useState(null); // State to store selected meeting ID
  const [attendanceDetails, setAttendanceDetails] = useState(null); // State to store attendance details

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/meeting');
        if (!response.ok) {
          throw new Error('Failed to fetch meetings');
        }
        const data = await response.json();
        setMeetings(data);
        setFilteredMeetings(data);
        // Initialize filtered meetings
      } catch (error) {
        setError(error.message);
      }
    };

    fetchMeetings();
  }, []);

  // Filter meetings based on the search query
  useEffect(() => {
    const filtered = meetings.filter((meeting) =>
      meeting.theme.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMeetings(filtered);
  }, [searchQuery, meetings]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleViewAttendance = async (meetingId) => {
    setSelectedMeetingId(meetingId); // Store the selected meeting ID
    try {
      const response = await fetch(`http://localhost:8080/api/meeting/${meetingId}/details`);
      if (!response.ok) {
        throw new Error('Failed to fetch attendance details');
      }
      const data = await response.json();
      setAttendanceDetails(data); // Store the fetched attendance details
      setShowAttendance(true);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Attendance List</h1> {/* Changed title to Attendance List */}
       
        {error && <div className="error">{error}</div>}

        <input
          type="text"
          placeholder="Search meetings by theme..."
          value={searchQuery}
          onChange={handleSearchChange}
          style={{ marginBottom: '20px', padding: '10px', width: '100%' }} // Style for search bar
        />
        <table>
          <thead>
            <tr>
              <th>Meeting Date</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Location</th>
              <th>Theme</th>
              <th>View Attendance</th> {/* Changed header */}
            </tr>
          </thead>
          <tbody>
            {filteredMeetings.length > 0 ? (
              filteredMeetings.map((meeting) => (
                <tr key={meeting.meetingId}>
                  <td>{meeting.meetingDate}</td>
                  <td>{meeting.startTime}</td>
                  <td>{meeting.endTime}</td>
                  <td>{meeting.location}</td>
                  <td>{meeting.theme}</td>
                  <td> 
                    <button
                      onClick={() => handleViewAttendance(meeting.meetingId)} // View attendance button
                      style={{ marginLeft: '10px', backgroundColor: 'white' }}
                    >
                      <i className="fas fa-check" style={{ backgroundColor: 'black' }}> </i> {/* Attendance icon */}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No meetings found</td> {/* Adjusted colspan */}
              </tr>
            )}
          </tbody>
        </table>

        {/* Conditionally render the Attendance list */}
        {showAttendance && selectedMeetingId && (
         <div className="attendance-list">
         <h2>Attendance Details for Meeting ID: {selectedMeetingId}</h2>
         {attendanceDetails.length > 0 ? (
           <table>
             <thead>
               <tr>
                 <th>Theme</th>
                 <th>First Name</th>
                 <th>Status</th>
               </tr>
             </thead>
             <tbody>
               {attendanceDetails.map((record, index) => (
                 <tr key={index}>
                   <td>{record.theme}</td>
                   <td>{record.firstName}</td>
                   <td>{record.status}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         ) : (
           <p>No attendance details available</p>
         )}
         <button type="button" onClick={() => setShowAttendance(false)}>
           Close
         </button>
       </div>
        )}

        <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default ViewAttendance;
