import React, { useState, useEffect } from 'react';

function MeetingRoleList({ onClose }) {
  const [roles, setRoles] = useState([]);
  const [filteredRoles, setFilteredRoles] = useState([]); // State for filtered roles
  const [searchQuery, setSearchQuery] = useState(''); // State for search query
  const [error, setError] = useState('');
  const [editingRole, setEditingRole] = useState(null);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/roles');
        if (!response.ok) {
          throw new Error('Failed to fetch roles');
        }
        const data = await response.json();
        setRoles(data);
        setFilteredRoles(data); // Initialize filtered roles
      } catch (error) {
        setError(error.message);
      }
    };

    fetchRoles();
  }, []);

  // Filter roles based on the search query
  useEffect(() => {
    const filtered = roles.filter((role) =>
      role.roleName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredRoles(filtered);
  }, [searchQuery, roles]);

  const handleDelete = async (roleId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/roles/${roleId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete role');
      }
      setRoles(roles.filter(role => role.roleId !== roleId));
      setFilteredRoles(filteredRoles.filter(role => role.roleId !== roleId));
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (role) => {
    setEditingRole(role);
  };

  const handleUpdate = async (e) => {
    try {
      const { roleId, ...updatedData } = editingRole;

      const response = await fetch(`http://localhost:8080/api/roles/${roleId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Failed to update role');
      }

      setRoles(roles.map(role =>
        role.roleId === roleId ? editingRole : role
      ));
      setFilteredRoles(filteredRoles.map(role =>
        role.roleId === roleId ? editingRole : role
      ));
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

  return (
    <div className="container">
      <div className="form-containerr">
        <h1>Meeting Roles</h1>
       
        {error && <div className="error">{error}</div>}
       
        <input
          type="text"
          placeholder="Search roles by name..."
          value={searchQuery}
          onChange={handleSearchChange}
          style={{ marginBottom: '20px', padding: '10px', width: '100%' }} // Style for search bar
        />
        <table>
          <thead>
            <tr>
              <th>Role Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRoles.length > 0 ? (
              filteredRoles.map((role) => (
                <tr key={role.roleId}>
                  <td>{role.roleName}</td>
                  <td>{role.description}</td>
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
                      onClick={() => handleDelete(role.roleId)}
                      style={{ cursor: 'pointer' }}
                    ></i>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No roles found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Edit Form */}
        {editingRole && (
          <div className="edit-form">
            <h2>Edit Role</h2>
            <form onSubmit={handleUpdate}>
              <label>
                Role Name:
                <input
                  type="text"
                  name="roleName"
                  value={editingRole.roleName}
                  onChange={handleChange}
                />
              </label>
              <label>
                Description:
                <input
                  type="text"
                  name="description"
                  value={editingRole.description}
                  onChange={handleChange}
                />
              </label>
              <button type="button" onClick={handleUpdate} style={{ borderRadius: 10,marginBottom:10 }}>
                Save Changes
              </button>
              <button type="button" onClick={() => setEditingRole(null)}>
                Close
              </button>
            </form>
          </div>
        )}
         <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default MeetingRoleList;
