const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const attendanceRoutes = require('./routes/attendance');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/attendance-portal';
const port = process.env.PORT || 5000;

const startServer = () => {
  app.use('/api/attendance', attendanceRoutes);

  app.get('/', (req, res) => {
    res.send({ message: 'Students Attendance Portal API is running' });
  });

  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
};

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(async () => {
    console.log('MongoDB connected');
    const Attendance = require('./models/Attendance');
    const count = await Attendance.countDocuments();
    if (count === 0) {
      await Attendance.insertMany([
        { studentName: 'Aisha Khan', status: 'Present' },
        { studentName: 'Ravi Patel', status: 'Absent' },
        { studentName: 'Mina Joshi', status: 'Present' },
      ]);
      console.log('Seeded initial attendance records');
    }
    startServer();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    console.warn('Continuing with in-memory attendance storage. Start MongoDB for persistence.');
    startServer();
  });
