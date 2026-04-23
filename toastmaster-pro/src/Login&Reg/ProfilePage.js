import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2'; 
import profile from '../sidebar-image/profile.jpg';// Optional, for showing alerts
 // To get the user ID from the route
import './ProfilePage.css'; // Assuming you have CSS for styling
import { useAuth } from '../Login&Reg/AuthContext';
function ProfilePage({onClose}) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
 // const { id } = useParams(); // Get the user ID from the route parameters
  const { role, id, setId } = useAuth();
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/register/getprofile/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch user profile');
        }
        const data = await response.json();
        setUser(data);
      } catch (error) {
        setError(error.message);
        Swal.fire({
          title: 'Error',
          text: error.message,
          icon: 'error',
          confirmButtonText: 'OK',
        });
      }
    };

    fetchUserProfile();
  }, [id]);

  if (error) return <div className="error">{error}</div>;
  if (!user) return <div>Loading...</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={profile || 'default-avatar.png'} alt={`${user.name}'s avatar`} className="profile-avatar" />
        <h1 className="profile-name">Hey,{user.name}</h1>
        {/* <p className="profile-email">{user.email}</p> */}
      </div>
      <div className="profile-details">
        <h2>Details</h2>
        <ul>
          <li><strong>Username:</strong> {user.username || 'N/A'}</li>
          <li><strong>password:</strong> {user.password || 'N/A'}</li>
         
        </ul>
      </div>
      <div className="profile-actions">
        <button className="edit-button">Edit Profile</button>
        <button className="settings-button">Settings</button>
      </div>
      <button className="close-button" onClick={onClose} style={{ borderRadius: 10, padding: '10px 20px', marginTop: '20px' }}>
          Close
        </button>
    </div>
  );
}

export default ProfilePage;
