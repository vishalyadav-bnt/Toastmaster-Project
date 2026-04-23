import React, { useState, useEffect } from 'react';

function RoleSetupForm({ meetingId, onSave, onCancel }) {
  const [roleCount, setRoleCount] = useState('');
  const [speakerCount, setSpeakerCount] = useState('');
  const [evaluatorCount, setEvaluatorCount] = useState('');
  const [roles, setRoles] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [speakerRoles, setSpeakerRoles] = useState([]);
  const [evaluatorRoles, setEvaluatorRoles] = useState([]);
  const [error, setError] = useState('');

  // Fetch roles from the backend
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/roles');
        if (!response.ok) {
          throw new Error('Failed to fetch roles');
        }
        const data = await response.json();
        setRoles(data);
      } catch (error) {
        console.error('Failed to load roles:', error);
      }
    };

    fetchRoles();
  }, []);

  // Update speaker roles when speakerCount changes
  useEffect(() => {
    const count = parseInt(speakerCount, 10);
    if (!isNaN(count) && count > 0) {
      setSpeakerRoles(Array.from({ length: count }, (_, i) => `Speaker ${i + 1}`));
    } else {
      setSpeakerRoles([]);
    }
  }, [speakerCount]);

  // Update evaluator roles when evaluatorCount changes
  useEffect(() => {
    const count = parseInt(evaluatorCount, 10);
    if (!isNaN(count) && count > 0) {
      setEvaluatorRoles(Array.from({ length: count }, (_, i) => `Evaluator ${i + 1}`));
    } else {
      setEvaluatorRoles([]);
    }
  }, [evaluatorCount]);

  // Handle role selection
  const handleRoleChange = (role) => {
    setSelectedRoles(prevSelectedRoles => {
      if (prevSelectedRoles.includes(role)) {
        return prevSelectedRoles.filter(r => r !== role);
      } else {
        return [...prevSelectedRoles, role];
      }
    });
  };

  // Validate selected roles count
  const validateRoleCount = () => {
    const count = parseInt(roleCount, 10);
    if (isNaN(count) || count <= 0) {
      setError('Role count must be a positive number.');
      return false;
    }
    let total=selectedRoles.length+speakerRoles.length+evaluatorRoles.length;
    if (total < count) {
      setError(`Please select at least ${count} roles.`);
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateRoleCount()) {
      return;
    }
    try {
      const response = await fetch('http://localhost:8080/api/meeting/rolesetup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roleCount,
          speakerCount,
          evaluatorCount,
          roles: [...selectedRoles, ...speakerRoles, ...evaluatorRoles],
          meeting: {
            meetingId: meetingId,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      onSave();
    } catch (error) {
      console.error('There was a problem with the fetch operation:', error);
    }
  };

  const rolesContainerStyle = {
    maxHeight: '80px',
    overflowY: 'auto',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginBottom: '10px',
    marginTop: '10px',
    backgroundColor: '#f9f9f9',
  };

  const formContainerStyle = {
    width: '100%',
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#fff',
  };

  const buttonStyle = {
    marginRight: '10px',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: '#fff',
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#6c757d',
  };

  return (
    <div className="form-overlay">
      <div className="form-container" style={formContainerStyle}>
        <h2 style={{ marginTop: '20px' }}>Role Setup for Meeting {meetingId}</h2>
        {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="roleCount">Role Count:</label>
            <input
              type="number"
              id="roleCount"
              value={roleCount}
              onChange={(e) => setRoleCount(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="speakerCount">Speaker Count:</label>
            <input
              type="number"
              id="speakerCount"
              value={speakerCount}
              onChange={(e) => setSpeakerCount(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="evaluatorCount">Evaluator Count:</label>
            <input
              type="number"
              id="evaluatorCount"
              value={evaluatorCount}
              onChange={(e) => setEvaluatorCount(e.target.value)}
              required
            />
          </div>

          <fieldset style={rolesContainerStyle}>
            <legend>Existing Roles:</legend>
            {roles.map(role => (
              <div key={role.id} style={{ marginBottom: '10px' }}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedRoles.includes(role.roleName)}
                    onChange={() => handleRoleChange(role.roleName)}
                  />
                  {role.roleName}
                </label>
              </div>
            ))}
          </fieldset>

          <fieldset style={rolesContainerStyle}>
            <legend>Dynamic Roles:</legend>
            {speakerRoles.map(role => (
              <div key={role} style={{ marginBottom: '10px' }}>
                <label>
                  <input
                    type="checkbox"
                    checked={true}
                    readOnly 
                  />
                  {role}
                </label>
              </div>
            ))}
            {evaluatorRoles.map(role => (
              <div key={role} style={{ marginBottom: '10px' }}>
                <label>
                  <input
                    type="checkbox"
                    checked={true}
                    readOnly
                  />
                  {role}
                </label>
              </div>
            ))}
          </fieldset>

          <div style={{ marginTop: 20 }}>
            <button type="submit" style={{ ...buttonStyle, marginBottom: '10px' }}>Save</button>
            <button type="button" onClick={onCancel} style={cancelButtonStyle}>Close</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RoleSetupForm;
