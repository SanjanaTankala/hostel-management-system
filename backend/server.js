const express = require("express");
const studentRoutes =
require("./routes/studentRoutes");
const authRoutes =
require("./routes/authRoutes");
const roomRoutes =
require("./routes/roomRoutes");
const complaintRoutes =
require("./routes/complaintRoutes");
const leaveRoutes =
require("./routes/leaveRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");


const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(cors());
app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);
app.use(
  "/api/students",
  studentRoutes
);
app.use(
  "/api/rooms",
  roomRoutes
);
app.use(
  "/api/complaints",
  complaintRoutes
);
app.use(
  "/api/leaves",
  leaveRoutes
);
app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.get("/", (req, res) => {
  res.send("Hostel Management API Running");
});

const PORT = process.env.PORT || 5000;


const connectDB = require("./config/db");

connectDB();

app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});
