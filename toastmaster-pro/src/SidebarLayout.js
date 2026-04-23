import React, { useState,useEffect} from 'react';
import './SidebarLayout.css';
import logo from './sidebar-image/logo.png';
import profile from './sidebar-image/profile.jpg';
import MeetingForm from './Meeting_Schdule/MeetingForm';
import MeetingSch from './Meeting_Schdule/MeetingSch';
import MeetingList from './Meeting_Schdule/MeetingList';
import AttendanceForm from './Meeting_Schdule/AttendanceForm';
import LoginForm from './Login&Reg/LoginForm';
import RegistrationForm from './Login&Reg/RegistrationForm';
import MeetingMonthList from './Roles_Allocation/MeetingMonthList';
import MeetingRoleList from './Roles_Allocation/MeetingRoleList';
import MemberForm from './Member/MemberForm';
import MemberList from './Member/MemberList';
import MeetingRoleSetupList from './Roles_Allocation/MeetingRoleSetupList';
import { useAuth } from './Login&Reg/AuthContext';
import DefaultHomePage from './Home/DefaultHomePage'; // Import your DefaultHomePage
import Check from './Meeting_Schdule/Check';
import ViewAttendance from './Roles_Allocation/ViewAttendance';
import MeetingData from './Roles_Allocation/MeetingData';
import MemberRole from './Members/MemberRole';
import MemberMeetingList from './Members/MemberMeetingList';
import ProfilePage from './Login&Reg/ProfilePage';

const SidebarLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState({ home: false, overview: false });
  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [showMeetingSch, setShowMeetingSch] = useState(false);
  const [showMeetingList, setShowMeetingList] = useState(false);
  const [showMeetingsetupRoleListList, setShowMeetingsetupRoleListList] = useState(false);
  const [showMeetingRoleList, setShowMeetingRoleList] = useState(false);
  const [showMeetingMonthList, setShowMeetingMonthList] = useState(false);
  const [showAttendanceForm, setShowAttendanceForm] = useState(false);
  const [profilePopupOpen, setProfilePopupOpen] = useState(false);
  const [loginFormOpen, setLoginFormOpen] = useState(false);
  const [registrationFormOpen, setRegistrationFormOpen] = useState(false);
  const [showMemberList, setMemberList] = useState(false);
  const [showavailibility, setavailibility] = useState(false);
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [viewAttendance, setViewAttendance] = useState(false);
  const [memberRole, setMemberRole] = useState(false);
  const [memberMeeting, setMemberMeeting] = useState(false);
  const [showProfile,setShoeProfile]=useState(false);
  const { role, id } = useAuth();



  const handleProfile = (e) => {
    e.preventDefault();
    setShoeProfile(true);
  };

  const handleCloseProfile = () => {
    setShoeProfile(false);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);



  const toggleSubmenu = (menu) => {
    setSubmenuOpen((prevState) => ({ ...prevState, [menu]: !prevState[menu] }));
  };

  const handleMeetingRoleClick = (e) => {
    e.preventDefault();
    setShowMeetingForm(true);
  };

  const handleCloseMeetingForm = () => {
    setShowMeetingForm(false);
  };

  // Member
  const handleMemberClick = (e) => {
    e.preventDefault();
    setShowMemberForm(true);
  };

  const handleMemberClose = () => {
    setShowMemberForm(false);
  };

  const handleMeetingSchClick = (e) => {
    e.preventDefault();
    setShowMeetingSch(true);
  };

  const handleCloseMeetingSch = () => {
    setShowMeetingSch(false);
  };

  const handleMeetingListClick = (e) => {
    e.preventDefault();
    setShowMeetingList(true);
  };

  const handleCloseMeetingList = () => {
    setShowMeetingList(false);
  };

  // Member List
  const handleMemberListClick = (e) => {
    e.preventDefault();
    setMemberList(true);
  };

  const handleCloseMemberList = () => {
    setMemberList(false);
  };

  // Meeting role setup list
  const handleMeetingsetuproleListClick = (e) => {
    e.preventDefault();
    setShowMeetingsetupRoleListList(true);
  };

  const handleCloseMeetingsetupRoleList = () => {
    setShowMeetingsetupRoleListList(false);
  };

  const handleMeetingMonthListClick = (e) => {
    e.preventDefault();
    setShowMeetingMonthList(true);
  };

  const handleCloseMeetingMonthList = () => {
    setShowMeetingMonthList(false);
  };

  const handleMeetingRoleListClick = (e) => {
    e.preventDefault();
    setShowMeetingRoleList(true);
  };

  const handleCloseMeetingRoleList = () => {
    setShowMeetingRoleList(false);
  };

  const handleAttendanceClick = (e) => {
    e.preventDefault();
    setShowAttendanceForm(true);
  };

  const handleCloseAttendanceForm = () => {
    setShowAttendanceForm(false);
  };

  const toggleProfilePopup = () => {
    setProfilePopupOpen(!profilePopupOpen);
  };

  const handleLoginClick = () => {
    setProfilePopupOpen(false);
    setLoginFormOpen(true);
  };

  const handleRegistrationClick = () => {
    setProfilePopupOpen(false);
    setRegistrationFormOpen(true);
  };

// handle check avalibilty
const handleAvailability = (e) => {
  e.preventDefault();
 setavailibility(true)
};

const handleCloseAvailibility = () => {
  setavailibility(false);
};

const handleViewAttendance = (e) => {
  e.preventDefault();
  setViewAttendance(true)
};

const handleCloseViewAttendance = () => {
  setViewAttendance(false);
};



const handleAll = (e) => {
  e.preventDefault();
  setShowAll(true)
};

const handleCloseAll = () => {
  setShowAll(false);
};


const handleMemberRole = (e) => {
  e.preventDefault();
  setMemberRole(true)
};

const handleCloseMemberRole = () => {
  setMemberRole(false);
};


const handleMemberMeetingList = (e) => {
  e.preventDefault();
  setMemberMeeting(true)
};

const handleCloseMemberMeeting = () => {
  setMemberMeeting(false);
};


  // Determine which component to show
  let content = null;
  if (showMeetingForm) content = <MeetingForm onClose={handleCloseMeetingForm} />;
  else if (showMeetingsetupRoleListList) content = <MeetingRoleSetupList onClose={handleCloseMeetingsetupRoleList} />;
  else if (showMemberForm) content = <MemberForm onClose={handleMemberClose} />;
  else if (showAll) content = <MeetingData onClose={handleCloseAll} />;
  else if (memberMeeting) content = <MemberMeetingList onClose={handleCloseMemberMeeting} />;
  else if (memberRole) content = <MemberRole onClose={handleCloseMemberRole} />;
  else if (showavailibility) content = <Check onClose={handleCloseAvailibility} />;
  else if (showProfile) content = <ProfilePage onClose={handleCloseProfile} />;
  else if (showMemberList) content = <MemberList onClose={handleCloseMemberList} />;
  else if (viewAttendance) content = <ViewAttendance onClose={handleCloseViewAttendance} />;
  else if (showMeetingSch) content = <MeetingSch onClose={handleCloseMeetingSch} />;
  else if (showMeetingList) content = <MeetingList onClose={handleCloseMeetingList} />;
  else if (showMeetingRoleList) content = <MeetingRoleList onClose={handleCloseMeetingRoleList} />;
  else if (showMeetingMonthList) content = <MeetingMonthList onClose={handleCloseMeetingMonthList} />;
  else if (showAttendanceForm) content = <AttendanceForm onClose={handleCloseAttendanceForm} />;
  else if (loginFormOpen) content = <LoginForm onClose={() => setLoginFormOpen(false)} />;
  else if (registrationFormOpen) content = <RegistrationForm onClose={() => setRegistrationFormOpen(false)} />;
  else content = <DefaultHomePage />;

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo_item">
          <i className="bx bx-menu" id="sidebarOpen" onClick={toggleSidebar}></i>
          <img src={logo} alt="Logo" />
          ToastMaster
        </div>
        <div className="search_bar">
          <input type="text" placeholder="Search" />
        </div>
        <div className="navbar_content">
          <i className="bi bi-grid-fill">ds</i>
          <i className="bx bx-sun" id="darkLight" onClick={toggleDarkMode}></i>
          <i className="bx bx-bell"></i>
          <img src={profile} alt="Profile" className="profile" onClick={toggleProfilePopup} />
          {profilePopupOpen && (
            <div className="profile_popup">
              <button onClick={handleLoginClick} style={{ color: 'black' }}>Login</button>
              <button onClick={handleRegistrationClick} style={{ color: 'black' }}>Logout</button>
            </div>
          )}
        </div>
      </nav>

      {/* Sidebar */}
      <nav className={`sidebar ${isSidebarOpen ? '' : 'close'}`}>
        <div className="menu_content">
          <ul className="menu_items">
            <div className="menu_title menu_dashboard"></div>
            <li className="item">
              <div className="nav_link submenu_item">
                <span className="navlink_icon">
                  <i className="bx bx-home-alt"></i>
                </span>
                <span className="navlink">Home</span>
              </div>
            </li>
            <li className="item">
              <div className="nav_link submenu_item" onClick={() => toggleSubmenu('overview')}>
                <span className="navlink_icon">
                  <i className="bx bx-grid-alt"></i>
                </span>
                <span className="navlink">Overview</span>
              </div>
            </li>
          </ul>

          <ul className="menu_items">
            <div className="menu_title menu_editor"></div>
            {role !== 'guest' && role !== 'member' && (
              <>
                <li className="item">
                  <a href="/form" className="nav_link" onClick={handleMeetingRoleClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-user-plus"></i>
                    </span>
                    <span className="navlink">Add Role</span>
                  </a>
                </li>
                <li className="item">
                  <a href="/form" className="nav_link" onClick={handleMeetingRoleListClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-user-circle"></i>
                    </span>
                    <span className="navlink">View Role</span>
                  </a>
                </li>

                <li className="item">
                  <a href="" className="nav_link" onClick={handleMemberClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-user-plus"></i>
                    </span>
                    <span className="navlink">Add Member</span>
                  </a>
                </li>

                <li className="item">
                  <a href="" className="nav_link" onClick={handleMemberListClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-user-plus"></i>
                    </span>
                    <span className="navlink">View Member</span>
                  </a>
                </li>

                <li className="item">
                  <a href="" className="nav_link" onClick={handleMeetingSchClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-calendar-plus"></i>
                    </span>
                    <span className="navlink">Meeting Schedule</span>
                  </a>
                </li>
                <li className="item">
                  <a href="" className="nav_link" onClick={handleMeetingListClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-list-ul"></i>
                    </span>
                    <span className="navlink">Meeting List</span>
                  </a>
                </li>
                <li className="item">
                  <a href="" className="nav_link" onClick={handleMeetingMonthListClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-cog"></i>
                    </span>
                    <span className="navlink">Set Role Count</span>
                  </a>
                </li>
                {/* Meeting role setup */}
                <li className="item">
                  <a href="" className="nav_link" onClick={handleMeetingsetuproleListClick}>
                    <span className="navlink_icon">
                      <i className="bx bx-list-ol"></i>
                    </span>
                    <span className="navlink">Set Role Allocation</span>
                  </a>
                </li>

                {/* check avaliabilty */}
                <li className="item">
                  <a href="" className="nav_link" onClick={handleAvailability}>
                    <span className="navlink_icon">
                      <i className="bx bx-calendar-check"></i>
                    </span>
                    <span className="navlink">Check Availability</span>
                  </a>
                </li>
                <li className="item">
                  <a href="" className="nav_link" onClick={handleViewAttendance}>
                    <span className="navlink_icon">
                      <i className="bx bx-chart"></i>
                    </span>
                    <span className="navlink">View Attendance</span>
                  </a>
                </li>
                <li className="item">
                  <a href="" className="nav_link" onClick={handleAll}>
                    <span className="navlink_icon">
                      <i className="bx bx-calendar"></i>
                    </span>
                    <span className="navlink">Month Attendance</span>
                  </a>
                </li>


              </>
            )}
            {role === 'member' && (
              <>
              <li className="item">
                <a href="" className="nav_link" onClick={handleProfile}>
                  <span className="navlink_icon">
                    <i className="bx bx-user"></i>
                  </span>
                  <span className="navlink">Profile</span>
                </a>
              </li>
              <li className="item">
                <a href="" className="nav_link" onClick={handleAttendanceClick}>
                  <span className="navlink_icon">
                    <i className="bx bx-calendar"></i>
                  </span>
                  <span className="navlink">Availability</span>
                </a>
              </li>

              <li className="item">
                <a href="" className="nav_link" onClick={handleMemberRole}>
                  <span className="navlink_icon">
                    <i className="bx bx-shield"></i>
                  </span>
                  <span className="navlink">Role</span>
                </a>
              </li>

              <li className="item">
                  <a href="" className="nav_link" onClick={handleMemberMeetingList}>
                    <span className="navlink_icon">
                      <i className="bx bx-list-check"></i>
                    </span>
                    <span className="navlink">Meeting List</span>
                  </a>
                </li>
              

              </>
            )}
          </ul>

          <ul className="menu_items">
            <div className="menu_title menu_setting"></div>
            <li className="item">
              <a href="" className="nav_link">
                <span className="navlink_icon">
                  <i className="bx bx-flag"></i>
                </span>
                <span className="navlink">Notice Board</span>
              </a>
            </li>
            <li className="item">
              <a href="" className="nav_link">
                <span className="navlink_icon">
                  <i className="bx bx-medal"></i>
                </span>
                <span className="navlink">Award</span>
              </a>
            </li>
            <li className="item">
              <a href="" className="nav_link">
                <span className="navlink_icon">
                  <i className="bx bx-cog"></i>
                </span>
                <span className="navlink">Setting</span>
              </a>
            </li>
            <li className="item">
              <a href="" className="nav_link">
                <span className="navlink_icon">
                  <i className="bx bx-layer"></i>
                </span>
                <span className="navlink">Features</span>
              </a>
            </li>

            
          </ul>

          {/* Sidebar Open / Close */}
          <div className="bottom_content">
            <div className="bottom expand_sidebar" onClick={toggleSidebar}>
              <span>{isSidebarOpen ? 'Collapse' : 'Expand'}</span>
              <i className={`bx ${isSidebarOpen ? 'bx-log-out' : 'bx-log-in'}`}></i>
            </div>
          </div>
        </div>
      </nav>

      <div className="main_content" id="mainContent">
        {content}
      </div>
    </div>
  );
};

export default SidebarLayout;
