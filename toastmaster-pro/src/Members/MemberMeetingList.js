import React, { useState, useEffect } from 'react';
import { useAuth } from '../Login&Reg/AuthContext';
import Swal from 'sweetalert2';

function MemberMeetingList({ onClose }) {
  const [meetings, setMeetings] = useState([]);
  const { role, id, setId } = useAuth();
  const [error, setError] = useState('');
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [roleToShow, setRoleToShow] = useState(null);

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/meeting');
        if (!response.ok) {
          throw new Error('Failed to fetch meetings');
        }
        const data = await response.json();
        setMeetings(data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchMeetings();
  }, []);

  const handleDelete = async (meetingId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/meeting/${meetingId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete meeting');
      }
      setMeetings(meetings.filter(meeting => meeting.meetingId !== meetingId));
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (meeting) => {
    setEditingMeeting(meeting);
  };

  const handleUpdate = async () => {
    try {
      const { meetingId, ...updatedData } = editingMeeting;

      const response = await fetch(`http://localhost:8080/api/meeting/${meetingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Failed to update meeting');
      }

      setMeetings(meetings.map(meeting =>
        meeting.meetingId === meetingId ? editingMeeting : meeting
      ));
      setEditingMeeting(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingMeeting({ ...editingMeeting, [name]: value });
  };

  const handleViewRole = async (meetingId, memberID) => {
    try {
      const response = await fetch(`http://localhost:8080/api/roles/getrole/${meetingId}/${memberID}`);
      if (!response.ok) {
        throw new Error('Failed to fetch role');
      }
      const role = await response.text(); // Assuming the API returns a plain text role

      if (role.trim() === 'No role allocated') {
        Swal.fire({
          title: 'No Role Allocated',
          text: 'You do not have a role for this meeting.',
          icon: 'warning',
          confirmButtonText: 'OK'
        });
      } else {
        Swal.fire({
          title: 'Your Role',
          text: role ||"You do not have a role for this meeting.",
          icon: 'info',
          confirmButtonText: 'OK',
          customClass: {
            popup: 'swal-popup', // Custom class for the popup
            title: 'swal-title',  // Custom class for the title
            content: 'swal-content' // Custom class for the content
          }
        });
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Meeting Data</h1>
      
        {error && <div className="error">{error}</div>}
        <table>
          <thead>
            <tr>
              <th>Meeting Date</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Location</th>
              <th>Theme</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {meetings.length > 0 ? (
              meetings.map((meeting) => (
                <tr key={meeting.meetingId}>
                  <td>{meeting.meetingDate}</td>
                  <td>{meeting.startTime}</td>
                  <td>{meeting.endTime}</td>
                  <td>{meeting.location}</td>
                  <td>{meeting.theme}</td>
                  <td>
                    <button onClick={() => handleViewRole(meeting.meetingId, id)}>
                       Role
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No meetings found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Edit Form */}
        {editingMeeting && (
          <div className="edit-form">
            <h2>Edit Meeting</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleUpdate(); }}>
              <label>
                Meeting Date:
                <input
                  type="date"
                  name="meetingDate"
                  value={editingMeeting.meetingDate}
                  onChange={handleChange}
                />
              </label>
              <label>
                Start Time:
                <input
                  type="time"
                  name="startTime"
                  value={editingMeeting.startTime}
                  onChange={handleChange}
                />
              </label>
              <label>
                End Time:
                <input
                  type="time"
                  name="endTime"
                  value={editingMeeting.endTime}
                  onChange={handleChange}
                />
              </label>
              <label>
                Location:
                <input
                  type="text"
                  name="location"
                  value={editingMeeting.location}
                  onChange={handleChange}
                />
              </label>
              <label>
                Theme:
                <input
                  type="text"
                  name="theme"
                  value={editingMeeting.theme}
                  onChange={handleChange}
                />
              </label>
              <button type="button" onClick={handleUpdate} style={{borderRadius:10}}>
                Save Changes
              </button>
              <button type="button" onClick={() => setEditingMeeting(null)}>
                Close
              </button>
            </form>
          </div>
        )}

        {/* Display Role */}
        {roleToShow && (
          <div className="role-info">
            <h2>Role Information</h2>
            <p>{roleToShow}</p>
            <button onClick={() => setRoleToShow(null)}>Close</button>
          </div>
        )}

        <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default MemberMeetingList;
