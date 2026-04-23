import React, { useState } from 'react';
import Swal from 'sweetalert2';

function MeetingData({ onClose }) {
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [meetings, setMeetings] = useState([]);
  const [attendanceReport, setAttendanceReport] = useState([]);
  const [error, setError] = useState('');

  const handleFetchData = async () => {
    if (!month || !year) {
      setError('Please enter both month and year');
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/meeting/month/${month}/${year}`);
      if (!response.ok) {
        throw new Error('Failed to fetch meeting data');
      }
      const data = await response.json();
      if (data.length === 0) {
        Swal.fire({
          title: 'No Data Found',
          text: 'There are no meetings for the specified month and year.',
          icon: 'info',
          confirmButtonText: 'OK'
        });
        setMeetings([]);
        setAttendanceReport([]);
      } else {
        setMeetings(data);
        setAttendanceReport(generateAttendanceReport(data));
      }
      setError('');
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'OK'
      });
      setError(error.message);
    }
  };

  const generateAttendanceReport = (data) => {
    // Calculate attendance count per member
    const attendanceMap = data.reduce((acc, meeting) => {
      const memberName = meeting.firstName; // Assuming 'firstName' is the member's name
      if (!acc[memberName]) {
        acc[memberName] = 0;
      }
      acc[memberName] += 1;
      return acc;
    }, {});

    const totalMeetings = data.length;

    // Convert map to array of objects with percentage
    return Object.keys(attendanceMap).map(memberName => ({
      firstName: memberName,
      meetingCount: attendanceMap[memberName],
      percentage: ((attendanceMap[memberName] / totalMeetings) * 100).toFixed(2)
    }));
  };

  const handleDownloadReport = () => {
    // Convert the attendance report to CSV
    const csvRows = [
      ['Member Name', 'Number of Meetings Attended', 'Attendance Percentage (%)'],
      ...attendanceReport.map(report => [report.firstName, report.meetingCount, report.percentage])
    ];

    const csvContent = csvRows.map(row => row.join(',')).join('\n');

    // Create a blob and link to download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'attendance_report.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container">
      <div className="form-container">
        <h1>Meeting Data</h1>

        {error && <div className="error">{error}</div>}

        <form>
          <label>
            Enter Month:
            <input
              type="text"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              placeholder="e.g., 09"
              style={{ marginBottom: '10px', padding: '10px', width: '100%' }}
            />
          </label>
          <br />
          <label>
            Enter Year:
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="e.g., 2024"
              style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
            />
          </label>
          <br />
          <button
            type="button"
            onClick={handleFetchData}
            style={{ borderRadius: 10, padding: '10px 20px' }}
          >
            Show Data
          </button>
        </form>

        {meetings.length > 0 && (
          <>
            <h2>Meeting Data</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>Meeting Name</th>
                  <th>Date</th>
                  <th>Member Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {meetings.map((meeting, index) => (
                  <tr key={index}>
                    <td>{meeting.theme}</td>
                    <td>{meeting.meetingDate}</td>
                    <td>{meeting.firstName}</td>
                    <td>{meeting.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {attendanceReport.length > 0 && (
              <>
                <h2>Attendance Report</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                  <thead>
                    <tr>
                      <th>Member Name</th>
                      <th>Number of Meetings Attended</th>
                      <th>Attendance Percentage (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceReport.map((report, index) => (
                      <tr key={index}>
                        <td>{report.firstName}</td>
                        <td>{report.meetingCount}</td>
                        <td>{report.percentage}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  style={{ borderRadius: 10, padding: '10px 20px', marginTop: '20px' }}
                >
                  Download Report
                </button>
              </>
            )}
          </>
        )}

        <button className="close-button" onClick={onClose} style={{ borderRadius: 10, padding: '10px 20px', marginTop: '20px' }}>
          Close
        </button>
      </div>
    </div>
  );
}

export default MeetingData;
