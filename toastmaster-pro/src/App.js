import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import SidebarLayout from './SidebarLayout';
import MeetingForm from './Meeting_Schdule/MeetingForm';
import { AuthProvider } from './Login&Reg/AuthContext';
 // Import the new component

function App() {
  return (
    <AuthProvider> {/* Wrap SidebarLayout with AuthProvider */}
      <Router>
        <SidebarLayout>
          <Routes>
            <Route path="/form" element={<MeetingForm />} />
            {/* Add other routes here as needed */}
          </Routes>
        </SidebarLayout>
      </Router>
    </AuthProvider>
  );
}


export default App;
