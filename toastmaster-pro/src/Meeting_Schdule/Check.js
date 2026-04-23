import React, { useState, useEffect } from 'react';

function Check({ onClose }) {
  const [attendanceList, setAttendanceList] = useState([]);
  const [filteredAttendance, setFilteredAttendance] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [editingAttendance, setEditingAttendance] = useState(null);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/member/attendance');
        if (!response.ok) {
          throw new Error('Failed to fetch attendance');
        }
        const data = await response.json();
        setAttendanceList(data);
        setFilteredAttendance(data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchAttendance();
  }, []);

  useEffect(() => {
    const filtered = attendanceList.filter((attendance) =>
      attendance.absentDate.includes(searchQuery) // Search by date
    );
    setFilteredAttendance(filtered);
  }, [searchQuery, attendanceList]);

  const handleDelete = async (attendanceId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/attendance/${attendanceId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete attendance');
      }
      setAttendanceList(attendanceList.filter(att => att.id !== attendanceId));
      setFilteredAttendance(filteredAttendance.filter(att => att.id !== attendanceId));
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (attendance) => {
    setEditingAttendance(attendance);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { id, ...updatedData } = editingAttendance;

      const response = await fetch(`http://localhost:8080/api/attendance/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Failed to update attendance');
      }

      setAttendanceList(attendanceList.map(att =>
        att.id === id ? editingAttendance : att
      ));
      setFilteredAttendance(filteredAttendance.map(att =>
        att.id === id ? editingAttendance : att
      ));
      setEditingAttendance(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingAttendance({ ...editingAttendance, [name]: value });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Availability List</h1>
       
        {error && <div className="error">{error}</div>}
        
        <input
          type="text"
          placeholder="Search by date"
          value={searchQuery}
          onChange={handleSearchChange}
          style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
        />
        <table>
          <thead>
            <tr>
              {/* <th>ID</th> */}
              <th>Name</th>
              <th>Absent Date</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendance.length > 0 ? (
              filteredAttendance.map((attendance) => (
                <tr key={attendance.id}>
                  {/* <td>{attendance.id}</td> */}
                  <td>{attendance.name}</td>
                  <td>{attendance.absentDate}</td>
                  <td>{attendance.reason}</td>
                  <td>{attendance.status}</td>
                  <td className="actions">
                    <i
                      className="fas fa-edit"
                      title="Edit"
                      onClick={() => handleEdit(attendance)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                    <i
                      className="fas fa-trash"
                      title="Delete"
                      onClick={() => handleDelete(attendance.id)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No records found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Edit Form */}
        {editingAttendance && (
          <div className="edit-form">
            <h2>Edit Attendance</h2>
            <form onSubmit={handleUpdate}>
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  value={editingAttendance.name}
                  onChange={handleChange}
                />
              </label>
              <label>
                Absent Date:
                <input
                  type="text"
                  name="absentDate"
                  value={editingAttendance.absentDate}
                  onChange={handleChange}
                />
              </label>
              <label>
                Reason:
                <input
                  type="text"
                  name="reason"
                  value={editingAttendance.reason}
                  onChange={handleChange}
                />
              </label>
              <label>
                Status:
                <input
                  type="text"
                  name="status"
                  value={editingAttendance.status}
                  onChange={handleChange}
                />
              </label>
              <button type="submit" style={{ borderRadius: 10, marginBottom: 10 }}>
                Save Changes
              </button>
              <button type="button" onClick={() => setEditingAttendance(null)}>
                Cancel
              </button>
            </form>
          </div>
        )}
         <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Check;
