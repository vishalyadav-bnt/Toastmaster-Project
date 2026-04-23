import React, { useState, useEffect } from 'react';

function MemberList({ onClose }) {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [editingMember, setEditingMember] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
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

    fetchMembers();
  }, []);

  useEffect(() => {
    const filtered = members.filter(member =>
      member.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMembers(filtered);
  }, [searchQuery, members]);

  const handleDelete = async (memberId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/member/${memberId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete member');
      }
      setMembers(members.filter(member => member.memberID !== memberId));
      setFilteredMembers(filteredMembers.filter(member => member.memberID !== memberId));
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setValidationErrors({});
  };

  const validateMember = (member) => {
    const errors = {};
    if (!member.firstName) errors.firstName = 'First name is required';
    // if (!member.lastName) errors.lastName = 'Last name is required';
    if (!member.email) errors.email = 'Email is required';
    if (!member.phone) errors.phone = 'Phone number is required';
    if (!member.joinDate) errors.joinDate = 'Join date is required';
    if (!member.membershipType) errors.membershipType = 'Membership type is required';
    if (!member.status) errors.status = 'Status is required';
    return errors;
  };

  const handleUpdate = async () => {
    const errors = validateMember(editingMember);
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    try {
      const { memberID, ...updatedData } = editingMember;
      const response = await fetch(`http://localhost:8080/api/member/${memberID}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Failed to update member');
      }

      setMembers(members.map(member =>
        member.memberID === memberID ? editingMember : member
      ));
      setFilteredMembers(filteredMembers.map(member =>
        member.memberID === memberID ? editingMember : member
      ));
      setEditingMember(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingMember({ ...editingMember, [name]: value });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Member Data</h1>
       
        {error && <div className="error">{error}</div>}
        
        <input
          type="text"
          placeholder="Search members by name..."
          value={searchQuery}
          onChange={handleSearchChange}
          style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
        />
        <table>
          <thead>
            <tr>
              <th>Member Name</th>
              {/* <th>Last Name</th> */}
              <th>Email</th>
              <th>Phone</th>
              <th>Join Date</th>
              <th>Membership Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.length > 0 ? (
              filteredMembers.map((member) => (
                <tr key={member.memberID}>
                  <td>{member.firstName}</td>
                  {/* <td>{member.lastName}</td> */}
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>{member.joinDate}</td>
                  <td>{member.membershipType}</td>
                  <td>{member.status}</td>
                  <td className="actions">
                    <i
                      className="fas fa-edit"
                      title="Edit"
                      onClick={() => handleEdit(member)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                    <i
                      className="fas fa-trash"
                      title="Delete"
                      onClick={() => handleDelete(member.memberID)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No members found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Edit Form */}
        {editingMember && (
          <div className="edit-form">
            <h2>Edit Member</h2>
            <form onSubmit={e => e.preventDefault()}>
              <label>
                Member Name:
                <input
                  type="text"
                  name="firstName"
                  value={editingMember.firstName}
                  onChange={handleChange}
                />
                {validationErrors.firstName && <div className="error">{validationErrors.firstName}</div>}
              </label>
              {/* <label>
                Last Name:
                <input
                  type="text"
                  name="lastName"
                  value={editingMember.lastName}
                  onChange={handleChange}
                />
                {validationErrors.lastName && <div className="error">{validationErrors.lastName}</div>}
              </label> */}
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  value={editingMember.email}
                  onChange={handleChange}
                />
                {validationErrors.email && <div className="error">{validationErrors.email}</div>}
              </label>
              <label>
                Phone:
                <input
                  type="text"
                  name="phone"
                  value={editingMember.phone}
                  onChange={handleChange}
                />
                {validationErrors.phone && <div className="error">{validationErrors.phone}</div>}
              </label>
              <label>
                Join Date:
                <input
                  type="date"
                  name="joinDate"
                  value={editingMember.joinDate}
                  onChange={handleChange}
                />
                {validationErrors.joinDate && <div className="error">{validationErrors.joinDate}</div>}
              </label>
              <label>
                Membership Type:
                <input
                  type="text"
                  name="membershipType"
                  value={editingMember.membershipType}
                  onChange={handleChange}
                />
                {validationErrors.membershipType && <div className="error">{validationErrors.membershipType}</div>}
              </label>
              <label>
                Status:
                <input
                  type="text"
                  name="status"
                  value={editingMember.status}
                  onChange={handleChange}
                />
                {validationErrors.status && <div className="error">{validationErrors.status}</div>}
              </label>
              <button type="button" onClick={handleUpdate} style={{ borderRadius: 10, marginBottom: 10 }}>
                Save Changes
              </button>
              <button type="button" onClick={() => setEditingMember(null)}>
                Cancel
              </button>
            </form>
          </div>
        )}
         <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default MemberList;
