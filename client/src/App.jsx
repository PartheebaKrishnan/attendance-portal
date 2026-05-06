import AttendancePortal from './components/AttendancePortal';

export default function App() {
  return (
    <div className="app-shell">
      <header>
        <h1>Students Attendance Portal</h1>
        <p>View, update, and delete attendance records instantly.</p>
      </header>

      <main>
        <AttendancePortal />
      </main>
    </div>
  );
}
