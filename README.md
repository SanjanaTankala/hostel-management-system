# Hostel Management System
A full-stack Hostel Management System built using the MERN Stack (MongoDB, Express.js, React.js, Node.js) to simplify hostel administration and student management.

## Features

### Authentication

- JWT Authentication
- Secure Login System
- Role-Based Access Control
- Admin, Warden, and Student Roles

### Student Management

- Add Students
- Update Student Information
- Delete Students
- Search Students

### Room Management

- Add Rooms
- Room Capacity Management
- Assign Rooms to Students
- Vacant Room Tracking
- Occupancy Tracking

### Complaint Management

- Raise Complaints
- View Complaint Status
- Resolve Complaints
- Complaint Tracking

### Leave Management

- Apply Leave
- Approve/Reject Leave
- Leave History Tracking

### Dashboard

- Total Students
- Total Rooms
- Occupied Beds
- Available Beds
- Pending Complaints
- Pending Leave Requests

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt

### Database

- MongoDB Atlas

## Project Structure

backend/
├── controllers/
├── middleware/
├── models/
├── routes/
├── config/
└── server.js

frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   ├── routes/
│   └── App.jsx

## Installation

### Clone Repository
git clone YOUR_GITHUB_REPOSITORY_URL

### Backend Setup
cd backend

npm install

Create `.env`

```
PORT=5000
JWT_SECRET=your_secret_key
MONGO_URI=your_mongodb_connection_string
```

npm run dev

### Frontend Setup
cd frontend

npm install

npm run dev

## Deployment
Frontend: Vercel

Backend: Render

Database: MongoDB Atlas

## Future Enhancements

- Email Notifications
- Attendance Tracking
- Fee Management
- Profile Management
- Reports and Analytics

## Author
Sanjana Tankala
