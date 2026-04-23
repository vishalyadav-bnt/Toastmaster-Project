import React, { useState } from 'react';
import Swal from 'sweetalert2';

function RoleForm({ onClose }) {
  const [roleName, setRoleName] = useState('');
  const [description, setDescription] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Clear previous error message
    setErrorMessage('');

    // Regular expression validations
    const roleNamePattern = /^[A-Za-z0-9\s]+$/; // Alphanumeric and spaces only
    const descriptionMinLength = 10; // Minimum length for description

    if (!roleName.trim()) {
      setErrorMessage('Role name is required.');
      return;
    }

    if (!roleNamePattern.test(roleName)) {
      setErrorMessage('Role name can only contain letters, numbers, and spaces.');
      return;
    }

    if (!description.trim()) {
      setErrorMessage('Role description is required.');
      return;
    }

    if (description.length < descriptionMinLength) {
      setErrorMessage(`Role description must be at least ${descriptionMinLength} characters long.`);
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/roles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roleName,
          description,
        }),
      });

      if (response.ok) {
        setRoleName('');
        setDescription('');
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Your Role has been saved',
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        const error = await response.text();
        setErrorMessage(`Error: ${error}`);
      }
    } catch (error) {
      setErrorMessage('An error occurred while submitting the form.');
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>Submit Role</h2>
       
        <form onSubmit={handleSubmit}>
          {errorMessage && <div className="error">{errorMessage}</div>}

          <label htmlFor="role_name">Role Name:</label>
          <input 
            type="text" 
            id="role_name" 
            value={roleName} 
            onChange={(e) => setRoleName(e.target.value)} 
            placeholder="Enter role name" 
            required 
          />

          <label htmlFor="role_description">Role Description:</label>
          <textarea 
            id="role_description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Enter role description" 
            required 
          />

          <input type="submit" value="Submit" />
          <button className="close-button" onClick={onClose} style={{marginTop:'10px'}}>Close</button>
        </form>
      </div>
    </div>
  );
}

export default RoleForm;
