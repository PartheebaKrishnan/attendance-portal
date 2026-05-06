import { useEffect, useState } from 'react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api/attendance' });

export default function AttendancePortal() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentStatus, setStudentStatus] = useState('Present');

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/');
      setAttendance(response.data);
    } catch (err) {
      setError('Unable to load attendance records.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (record) => {
    const nextStatus = record.status === 'Present' ? 'Absent' : 'Present';

    try {
      const response = await api.put(`/${record._id}`, { status: nextStatus });
      setAttendance((prev) => prev.map((item) => (item._id === record._id ? response.data : item)));
    } catch (err) {
      setError('Failed to update attendance status.');
    }
  };

  const deleteRecord = async (id) => {
    try {
      await api.delete(`/${id}`);
      setAttendance((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError('Failed to delete attendance record.');
    }
  };

  const createAttendance = async (event) => {
    event.preventDefault();
    if (!studentName.trim()) {
      setError('Please enter a student name.');
      return;
    }

    try {
      setError('');
      const response = await api.post('/', {
        studentName: studentName.trim(),
        status: studentStatus,
      });
      setAttendance((prev) => [response.data, ...prev]);
      setStudentName('');
      setStudentStatus('Present');
    } catch (err) {
      setError('Failed to add attendance record.');
    }
  };

  return (
    <section className="attendance-portal">
      {error && <div className="alert">{error}</div>}
      <form className="attendance-form" onSubmit={createAttendance}>
        <div className="field-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter student name"
          />
        </div>
        <div className="field-group">
          <label htmlFor="studentStatus">Status</label>
          <select
            id="studentStatus"
            value={studentStatus}
            onChange={(e) => setStudentStatus(e.target.value)}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
        <button type="submit">Add Attendance</button>
      </form>
      {loading ? (
        <div className="empty-state">Loading attendance records...</div>
      ) : (
        <>
          <div className="summary">
            <p>Total records: <strong>{attendance.length}</strong></p>
            <button type="button" onClick={fetchAttendance}>Refresh</button>
          </div>

          {attendance.length === 0 ? (
            <div className="empty-state">No attendance records found.</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Status</th>
                    <th>Recorded At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((record) => (
                    <tr key={record._id}>
                      <td>{record.studentName}</td>
                      <td>
                        <span className={`status-pill ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>{new Date(record.recordedAt).toLocaleString()}</td>
                      <td className="actions">
                        <button type="button" onClick={() => updateStatus(record)}>
                          Toggle Status
                        </button>
                        <button type="button" className="danger" onClick={() => deleteRecord(record._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
