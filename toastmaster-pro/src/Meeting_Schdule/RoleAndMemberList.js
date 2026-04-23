import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2'; // Import SweetAlert2

function RoleAndMemberList({ meeting, meetingId, onClose }) {
  const [roles, setRoles] = useState([]);
  const [filteredRoles, setFilteredRoles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [editingRole, setEditingRole] = useState(null);
  const [detailedMessage, setDetailedMessage] = useState('');
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [memberSearchQuery, setMemberSearchQuery] = useState('');

  // Function to fetch roles
  const fetchRoles = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/roles/getrole/${meetingId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch roles');
      }
      const data = await response.json();
      console.log('Fetched roles:', data);
      const formattedData = data.map(item => ({
        roleName: item[3],
        memberName: item[0],
        email: item[1],
        roleAssignmentID: item[2],
        memberId: item[4],
        attendance: item[5] || 'Absent' // Assuming attendance is part of the data
      }));
      setRoles(formattedData);
      setFilteredRoles(formattedData);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, [meetingId]);

  useEffect(() => {
    console.log('Roles before filtering:', roles); // Debug log
    const filtered = roles.filter((role) =>
      (role.roleName || '').toLowerCase().includes(searchQuery.toLowerCase())
    );
    console.log('Filtered roles:', filtered); // Debug log
    setFilteredRoles(filtered);
  }, [searchQuery, roles]);

  const fetchMembers = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/member');
      if (!response.ok) {
        throw new Error('Failed to fetch members');
      }
      const data = await response.json();
      setMembers(data);
      setFilteredMembers(data);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    const filtered = members.filter(member =>
      (member.name || '').toLowerCase().includes(memberSearchQuery.toLowerCase())
    );
    setFilteredMembers(filtered);
  }, [memberSearchQuery, members]);

  const handleDelete = async (roleId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/roles/roleAllocation/${roleId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete Role Allocation');
      }
      const updatedRoles = roles.filter(role => role.roleAssignmentID !== roleId);
      setRoles(updatedRoles);
      setFilteredRoles(updatedRoles);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (role) => {
    setEditingRole(role);
    setMemberSearchQuery('');
    fetchMembers(); // Ensure we have the latest members list
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingRole) return;

    try {
      const { roleAssignmentID, memberId } = editingRole;
      const response = await fetch(`http://localhost:8080/api/roles/roleAllocation/${roleAssignmentID}/${memberId}`, {
        method: 'PATCH',
      });
      if (!response.ok) {
        throw new Error('Failed to update Role Allocation');
      }
      // Refresh roles after the update
      await fetchRoles();
      setEditingRole(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingRole({ ...editingRole, [name]: value });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleMemberSearchChange = (e) => {
    setMemberSearchQuery(e.target.value);
  };

  const handleMemberSelect = (member) => {
    setEditingRole({ ...editingRole, memberName: member.firstName, email: member.email, memberId: member.memberID });
    setMemberSearchQuery(''); // Clear search query
    setFilteredMembers([]); // Hide the dropdown
  };

  const handleAttendanceChange = async (memberId, meetingId, newAttendance) => {
    try {
      const result = await Swal.fire({
        title: 'Are you sure?',
        text: `Do you want to mark this role as ${newAttendance}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, update it!'
      });

      const attendanceObject = {
        meeting: {
          meetingId: meetingId,
        },
        member: {
          memberID: memberId,
        },
        status: newAttendance
      };
      console.log(attendanceObject);
      if (result.isConfirmed) {
        const response = await fetch(`http://localhost:8080/api/meeting/attendance`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(attendanceObject)
        });
        if (!response.ok) {
          throw new Error('Failed to update attendance');
        }
        const updatedRoles = roles.map(role =>
          role.memberID === memberId ? { ...role, attendance: newAttendance } : role
        );
        setRoles(updatedRoles);
        setFilteredRoles(updatedRoles);
        Swal.fire(
          'Updated!',
          `Attendance has been marked as ${newAttendance}.`,
          'success'
        );
      }
    } catch (error) {
      setError(error.message);
      Swal.fire(
        'Error!',
        'There was an error updating the attendance.',
        'error'
      );
    }
  };

  const generateDetailedMessage = () => {
    if (!roles.length) return '';

    const meetingName = 'Role Allocation';
    const meetingIdValue = meetingId || 'N/A'; // Correctly use the meetingId prop
    const date = meeting.meetingDate || "N/A"; // You can update these values if they are available
    const time = meeting.startTime || "N/A";
    const presidingOfficer = 'Not assigned';
    const tmod = 'Not assigned';
    const theme = 'To Be Decided';
    const roleMemberPairs = roles.map(role => ({
      role: role.roleName,
      member: role.memberName,
      attendance: role.attendance
    }));
    const formattedRoleMemberPairs = roleMemberPairs.map(pair => `🌄 ${pair.role} || ${pair.member}`).join('\n');

    return `*
      Meeting Special:* ${meetingName} 🤩😎
      
      Role Allocation for PTMC Meeting # ${meetingIdValue}
      
      *All Meeting roles filled* 🥳
      
      🗓 Date | ${date}
      
      ⏳ Time | ${time}
      
      👑 Presiding Officer | ${presidingOfficer}
      
      🧢 TMOD | ${tmod}
      🎭 Theme: ${theme}
      
      ROLE PLAYERS:${formattedRoleMemberPairs}
    `;
  };

  const handleShowMessage = () => {
    setDetailedMessage(generateDetailedMessage());
  };

  const handleShareOnWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(detailedMessage)}`;
    window.open(url, '_blank');
  };

  const handleShareOnFacebook = () => {
    const url = `https://www.facebook.com/dialog/share?app_id=YOUR_APP_ID&display=popup&href=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(detailedMessage)}`;
    window.open(url, '_blank');
  };


  return (
    <div className="container">
      <div className="form-container">
        <h1>Role and Member List</h1>
        <button className="close-btn" onClick={onClose}>×</button>
        {error && <div className="error">{error}</div>}

        <input
          type="text"
          placeholder="Search roles by name..."
          value={searchQuery}
          onChange={handleSearchChange}
          style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
        />
        <table>
          <thead>
            <tr>
              <th>Role Name</th>
              <th>Member Name</th>
              <th>Attendance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRoles.length > 0 ? (
              filteredRoles.map((role, index) => (
                <tr key={index}>
                  <td>{role.roleName}</td>
                  <td>{role.memberName}</td>
                  <td>
                  <button onClick={() => handleAttendanceChange(role.memberId, meetingId, 'Present')}>Present</button>
                  <button onClick={() => handleAttendanceChange(role.memberId, meetingId, 'Absent')}>Absent</button>
                  </td>
                  <td className="actions">
                    <i
                      className="fas fa-edit"
                      title="Edit"
                      onClick={() => handleEdit(role)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                    <i
                      className="fas fa-trash"
                      title="Delete"
                      onClick={() => handleDelete(role.roleAssignmentID)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No roles found</td>
              </tr>
            )}
          </tbody>
        </table>

        {editingRole && (
          <div className="edit-form">
            <h2>Edit Role</h2>
            <form onSubmit={handleUpdate}>
              <label>
                Role Name:
                <input
                  type="text"
                  name="roleName"
                  value={editingRole.roleName || ''}
                  onChange={handleChange}
                  readOnly
                />
              </label>
              <label>
                Member Name:
                <input
                  type="text"
                  name="memberName"
                  value={editingRole.memberName || ''}
                  onFocus={() => setMemberSearchQuery('')} // Clear search query on focus
                  onChange={handleMemberSearchChange} // Handle search change
                />
                {filteredMembers.length > 0 && (
                  <div className="member-suggestions" style={{ border: '1px solid #ddd', maxHeight: '150px', overflowY: 'scroll' }}>
                    {filteredMembers.map((member, index) => (
                      <div
                        key={index}
                        className="member-suggestion"
                        onClick={() => handleMemberSelect(member)}
                        style={{ padding: '10px', cursor: 'pointer' }}
                      >
                        {member.firstName}
                      </div>
                    ))}
                  </div>
                )}
              </label>
              <label>
                Member Email:
                <input
                  type="text"
                  name="email"
                  value={editingRole.email || ''}
                  onChange={handleChange}
                  readOnly // Optional: Make it read-only if you don't want users to edit it
                />
              </label>
              <button type="submit" style={{ borderRadius: 10, marginBottom: 10 }}>
                Save Changes
              </button>
              <button type="button" onClick={() => setEditingRole(null)}>
                Close
              </button>
            </form>
          </div>
        )}

        <button onClick={handleShowMessage} style={{ marginTop: '20px', padding: '10px 20px' }}>
          Show Detailed Message
        </button>

        {detailedMessage && (
          <div>
            <p>Generated Message:</p>
            <pre>{detailedMessage}</pre>
            <button onClick={handleShareOnWhatsApp}>Share on <i className='fab fa-whatsapp'></i> </button>
            <button onClick={handleShareOnFacebook}>Share on <i className='fab fa-facebook'></i></button>
          </div>
        )}
      </div>
    </div>
  );
}

export default RoleAndMemberList;
