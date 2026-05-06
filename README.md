# Students Attendance Portal

A full-stack web application using React, Node.js, Express, and MongoDB to manage student attendance.

## Features

- Fetch attendance list from the server (`GET /api/attendance`)
- Toggle attendance status using `PUT /api/attendance/:id`
- Delete attendance records using `DELETE /api/attendance/:id`
- Instant list updates in the UI without page refresh

## Setup

### 1. Backend

```bash
cd "c:\Users\DELL\Desktop\fsd tutorial -2\server"
npm install
```

Create a `.env` file from `.env.example`:

```bash
copy .env.example .env
```

Then run the backend:

```bash
npm run dev
```

> If MongoDB is not installed or running, the server now continues with an in-memory attendance store. Install and start MongoDB for persistent storage.

### 2. Frontend

```bash
cd "c:\Users\DELL\Desktop\fsd tutorial -2\client"
npm install
npm run dev
```

The React app will run on `http://localhost:5173` and proxy API requests to `http://localhost:5000`.

## API Endpoints

- `GET /api/attendance`
- `PUT /api/attendance/:id` with body `{ status: "Present" | "Absent" }`
- `DELETE /api/attendance/:id`
- `POST /api/attendance` with body `{ studentName, status }` (optional create route)

## Notes

- Ensure MongoDB is running locally or update `MONGO_URI` in `server/.env`.
- The frontend uses Axios and React hooks to keep the attendance list synced after every update.
