import React, { useState, useEffect } from 'react';
import RoleAndMemberManagement from './RoleAndMemberManagement';

function MeetingRoleSetupList({ onClose }) {
    const [meetings, setMeetings] = useState([]);
    const [filteredMeetings, setFilteredMeetings] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState('');
    const [editingMeeting, setEditingMeeting] = useState(null);
    const [editingRole, setEditingRole] = useState(null);

    useEffect(() => {
        fetchMeetings();
    }, []);

    useEffect(() => {
        const filtered = meetings.filter((meeting) =>
            meeting.theme && meeting.theme.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredMeetings(filtered);
    }, [searchQuery, meetings]);

    const fetchMeetings = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/meeting/rolesetup_details');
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

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/meeting/rolesetup/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete meeting');
            }
            await fetchMeetings(); // Refetch meetings after deletion
        } catch (error) {
            setError(error.message);
        }
    };

    const handleEdit = (meeting) => {
        setEditingMeeting(meeting);
    };

    const handleUpdate = async () => {
        try {
            const response = await fetch(`http://localhost:8080/api/meeting/rolesetup/${editingMeeting.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editingMeeting),
            });

            if (!response.ok) {
                throw new Error('Failed to update meeting');
            }

            await fetchMeetings(); // Refetch meetings after update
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

    const handleRole = (meeting) => {
        setEditingRole(meeting);
    };

    const handleSaveRoleSetup = (setupData) => {
        setEditingRole(null);
        fetchMeetings(); // Refetch meetings after role setup
    };

    const handleCancelRoleSetup = () => {
        setEditingRole(null);
    };

    return (
        <div className="container">
            <div className="form-containerr">
                <h1>Meeting Role Allocation</h1>
               
                {error && <div className="error">{error}</div>}

                <input
                    type="text"
                    placeholder="Search meetings by theme..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
                />
                <table>
                    <thead>
                        <tr>
                            <th>Meeting Date</th>
                            <th>Start Time</th>
                            <th>End Time</th>
                            <th>Location</th>
                            <th>Theme</th>
                            <th>Roles</th>
                            <th>Evaluators</th>
                            <th>Speakers</th>
                            <th>Actions</th>
                            <th>Operation</th>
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
                                    <td>{meeting.roleCount}</td>
                                    <td>{meeting.evaluatorCount}</td>
                                    <td>{meeting.speakerCount}</td>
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
                                            onClick={() => handleDelete(meeting.id)}
                                            style={{ cursor: 'pointer' }}
                                        ></i>
                                    </td>
                                    <td>
                                        <button type="button" onClick={() => handleRole(meeting)}>
                                            Role
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="10">No meetings found</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {editingMeeting && (
                    <div className="edit-form">
                        <h2>Edit Meeting Role Setup</h2>
                        <form onSubmit={e => { e.preventDefault(); handleUpdate(); }}>
                            <label>
                                Evaluator Count:
                                <input
                                    type="number"
                                    name="evaluatorCount"
                                    value={editingMeeting.evaluatorCount}
                                    onChange={handleChange}
                                />
                            </label>
                            <label>
                                Role Count:
                                <input
                                    type="number"
                                    name="roleCount"
                                    value={editingMeeting.roleCount}
                                    onChange={handleChange}
                                />
                            </label>
                            <label>
                                Speaker Count:
                                <input
                                    type="number"
                                    name="speakerCount"
                                    value={editingMeeting.speakerCount}
                                    onChange={handleChange}
                                />
                            </label>
                            <button type="button" onClick={handleUpdate} style={{ borderRadius: 10,marginBottom:10 }}>
                                Save Changes
                            </button>
                            <button type="button" onClick={() => setEditingMeeting(null)}>
                                Close
                            </button>
                        </form>
                    </div>
                )}
                <button className="close-button" onClick={onClose}>Close</button>
            </div>
            {editingRole && (
                <RoleAndMemberManagement
                    meeting={editingRole}
                    onSave={handleSaveRoleSetup}
                    onCancel={handleCancelRoleSetup}
                />
            )}
        </div>
    );
}

export default MeetingRoleSetupList;