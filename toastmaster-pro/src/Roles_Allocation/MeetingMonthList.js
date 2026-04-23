import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import RoleSetupForm from './RoleSetupForm';

function MeetingMonthList({ onClose }) {
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [error, setError] = useState('');
  const [editingMeeting, setEditingMeeting] = useState(null);

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/meeting/month');
        if (!response.ok) {
          throw new Error('Failed to fetch meetings');
        }
        const data = await response.json();
        setMeetings(data);
        setFilteredMeetings(data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchMeetings();
  }, []); // added empty dependency array to prevent continuous fetching

  const handleRoleSetupClick = (meetingId, meetingDate) => {
    const today = new Date();
    const meetingDateObj = new Date(meetingDate);

    // Reset the time portion of today's date for comparison
    today.setHours(0, 0, 0, 0);

    if (meetingDateObj < today) {
      Swal.fire({
        title: 'Role Allocation Not Allowed',
        text: 'This meeting is in the past. Role allocation is not allowed for past meetings.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
    } else if (meetingDateObj.getTime() === today.getTime()) {
      Swal.fire({
        title: 'Meeting Today',
        text: 'This meeting is scheduled for today. Proceed with role setup?',
        icon: 'info',
        showCancelButton: true,
        confirmButtonText: 'Proceed',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          setEditingMeeting(meetingId);
        }
      });
    } else {
      setEditingMeeting(meetingId);
    }
  };

  const handleSaveRoleSetup = (setupData) => {
    // Handle saving role setup data (e.g., send it to your backend)
    console.log('Role setup data:', setupData);
    setEditingMeeting(null);
  };

  const handleCancelRoleSetup = () => {
    setEditingMeeting(null);
  };

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Meeting Data</h1>
        <button className="close-btn" onClick={onClose}>Close</button>
        {error && <div className="error">{error}</div>}
        
        <table>
          <thead>
            <tr>
              <th>Meeting Date</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Location</th>
              <th>Theme</th>
              <th>Actions</th>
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
                    <button onClick={() => handleRoleSetupClick(meeting.meetingId, meeting.meetingDate)}>
                      Role Setup
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No meetings found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editingMeeting && (
        <RoleSetupForm
          meetingId={editingMeeting}
          onSave={handleSaveRoleSetup}
          onCancel={handleCancelRoleSetup}
        />
      )}
    </div>
  );
}

export default MeetingMonthList;
