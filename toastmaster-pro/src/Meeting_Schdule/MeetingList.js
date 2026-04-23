import React, { useState, useEffect } from 'react';
import RoleAndMemberList from './RoleAndMemberList';// Import the RoleAndMemberList component

function MeetingList({ onClose }) {
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]); // State for filtered meetings
  const [searchQuery, setSearchQuery] = useState(''); // State for search query
  const [error, setError] = useState('');
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [showRoleAndMemberList, setShowRoleAndMemberList] = useState(false); // State to control RoleAndMemberList visibility
  const [selectedMeetingId, setSelectedMeetingId] = useState(null); // State to store selected meeting ID
  const [selectedMeeting, setSelectedMeeting] = useState(null); // State to store selected meeting

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/meeting');
        if (!response.ok) {
          throw new Error('Failed to fetch meetings');
        }
        const data = await response.json();
        setMeetings(data);
        setFilteredMeetings(data); // Initialize filtered meetings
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

  const handleDelete = async (meetingId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/meeting/${meetingId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete meeting');
      }
      setMeetings(meetings.filter(meeting => meeting.meetingId !== meetingId));
      setFilteredMeetings(filteredMeetings.filter(meeting => meeting.meetingId !== meetingId));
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
      setFilteredMeetings(filteredMeetings.map(meeting =>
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

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  const handleViewRoles = (meeting) => {
    setSelectedMeeting(meeting); // Store the entire meeting object
    setShowRoleAndMemberList(true);
  };

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Meeting Data</h1>
       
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
              <th>Actions</th>
              <th>View Role</th>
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
                  <td className="actions">
                    <i
                      className="fas fa-edit"
                      title="Edit"
                      onClick={() => handleEdit(meeting)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                    <i
                      className="fas fa-trash"
                      title="Delete"
                      onClick={() => handleDelete(meeting.meetingId)}
                      style={{ cursor: 'pointer' }}
                    ></i>

                  </td>
                  <td> <button
                    onClick={() => handleViewRoles(meeting)} // View roles button
                    style={{ marginLeft: '10px',backgroundColor:'white'}}
                  >
                  <i class="fas fa-eye" style={{backgroundColor:'black'}}> </i> 
                  </button></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No meetings found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Edit Form */}
        {editingMeeting && (
          <div className="edit-form">
            <h2>Edit Meeting</h2>
            <form onSubmit={e => e.preventDefault()}>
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
              <button type="button" onClick={handleUpdate} style={{ borderRadius: 10, marginBottom: 10 }}>
                Save Changes
              </button>
              <button type="button" onClick={() => setEditingMeeting(null)}>
                Close
              </button>
            </form>
          </div>
        )}

        {/* Conditionally render the RoleAndMemberList component */}
        {showRoleAndMemberList && selectedMeeting && (
          <RoleAndMemberList
            meeting={selectedMeeting}
            meetingId={selectedMeeting.meetingId}
            onClose={() => setShowRoleAndMemberList(false)} // Close button handler
          />
        )}
       <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default MeetingList;
