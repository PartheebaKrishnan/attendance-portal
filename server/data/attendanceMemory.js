const records = [
  {
    _id: generateId(),
    studentName: 'Aisha Khan',
    status: 'Present',
    recordedAt: new Date().toISOString(),
  },
  {
    _id: generateId(),
    studentName: 'Ravi Patel',
    status: 'Absent',
    recordedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    _id: generateId(),
    studentName: 'Mina Joshi',
    status: 'Present',
    recordedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
];

function generateId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function findAll() {
  return records.slice().sort((a, b) => new Date(b.recordedAt) - new Date(a.recordedAt));
}

function findById(id) {
  return records.find((record) => record._id === id) || null;
}

function create({ studentName, status }) {
  const newRecord = {
    _id: generateId(),
    studentName,
    status,
    recordedAt: new Date().toISOString(),
  };
  records.unshift(newRecord);
  return newRecord;
}

function updateStatus(id, status) {
  const record = findById(id);
  if (!record) return null;
  record.status = status;
  return record;
}

function deleteById(id) {
  const index = records.findIndex((record) => record._id === id);
  if (index === -1) return false;
  records.splice(index, 1);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  updateStatus,
  deleteById,
};
