import React, { useState } from 'react';
import './Member.css';
function MemberForm({ onClose }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [membershipType, setMembershipType] = useState('');
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');

    // Validation checks
    if (!firstName.trim()) {
      setErrorMessage('First name is required.');
      return;
    }

    // if (!lastName.trim()) {
    //   setErrorMessage('Last name is required.');
    //   return;
    // }

    if (!email.trim()) {
      setErrorMessage('Email is required.');
      return;
    }

    // Submit data to the Spring Boot backend
    try {
      const response = await fetch('http://localhost:8080/api/member', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          joinDate,
          membershipType,
          status,
        }),
      });

      if (response.ok) {
        alert('Member created successfully!');
        // Optionally, clear the form
        setFirstName('');
        setLastName('');
        setEmail('');
        setPhone('');
        setJoinDate('');
        setMembershipType('');
        setStatus('');
      } else {
        setErrorMessage('Failed to create member.');
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred while creating the member.');
    }
  };

  return (
    <div className="form-overlay1">
      <div className="form-container1">
        <h2>Create Member</h2>
        
        <form onSubmit={handleSubmit}>
          {errorMessage && <div className="error">{errorMessage}</div>}
          
          <label htmlFor="first_name">Member Name:</label>
          <input 
            type="text" 
            id="first_name" 
            value={firstName} 
            onChange={(e) => setFirstName(e.target.value)} 
            placeholder="Enter first name" 
            required 
          />

          {/* <label htmlFor="last_name">Last Name:</label>
          <input 
            type="text" 
            id="last_name" 
            value={lastName} 
            onChange={(e) => setLastName(e.target.value)} 
            placeholder="Enter last name" 
            required 
          /> */}

          <label htmlFor="email">Email:</label>
          <input 
            type="email" 
            id="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Enter email" 
            required 
          />

          <label htmlFor="phone">Phone:</label>
          <input 
            type="text" 
            id="phone" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            placeholder="Enter phone number" 
          />

          <label htmlFor="join_date">Join Date:</label>
          <input 
            type="date" 
            id="join_date" 
            value={joinDate} 
            onChange={(e) => setJoinDate(e.target.value)} 
            required 
          />

          <label htmlFor="membership_type">Membership Type:</label>
          <input 
            type="text" 
            id="membership_type" 
            value={membershipType} 
            onChange={(e) => setMembershipType(e.target.value)} 
            placeholder="Enter membership type" 
          />

          <label htmlFor="status">Status:</label>
          <input 
            type="text" 
            id="status" 
            value={status} 
            onChange={(e) => setStatus(e.target.value)} 
            placeholder="Enter status" 
          />

          <input type="submit" value="Submit" style={{marginBottom:'10px'}}/>
          <button className="close-button" onClick={onClose}>Close</button>
        </form>
      </div>
    </div>
  );
}

export default MemberForm;
