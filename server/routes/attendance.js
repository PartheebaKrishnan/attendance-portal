const express = require('express');
const mongoose = require('mongoose');
const Attendance = require('../models/Attendance');
const memoryStore = require('../data/attendanceMemory');

const router = express.Router();

const useMemoryStore = () => mongoose.connection.readyState !== 1;

router.get('/', async (req, res) => {
  try {
    if (useMemoryStore()) {
      return res.json(memoryStore.findAll());
    }

    const attendance = await Attendance.find().sort({ recordedAt: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attendance records' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Present', 'Absent'].includes(status)) {
      return res.status(400).json({ error: 'Status must be Present or Absent' });
    }

    if (useMemoryStore()) {
      const attendance = memoryStore.updateStatus(req.params.id, status);
      if (!attendance) {
        return res.status(404).json({ error: 'Attendance record not found' });
      }
      return res.json(attendance);
    }

    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!attendance) {
      return res.status(404).json({ error: 'Attendance record not found' });
    }

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update attendance' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    if (useMemoryStore()) {
      const deleted = memoryStore.deleteById(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Attendance record not found' });
      }
      return res.json({ message: 'Record deleted successfully' });
    }

    const attendance = await Attendance.findByIdAndDelete(req.params.id);

    if (!attendance) {
      return res.status(404).json({ error: 'Attendance record not found' });
    }

    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete attendance record' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { studentName, status } = req.body;
    if (useMemoryStore()) {
      const attendance = memoryStore.create({ studentName, status });
      return res.status(201).json(attendance);
    }

    const attendance = new Attendance({ studentName, status });
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create attendance record' });
  }
});

module.exports = router;
