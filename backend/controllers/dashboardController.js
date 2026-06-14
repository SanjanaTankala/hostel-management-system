const Student = require("../models/Student");
const Room = require("../models/Room");
const Complaint = require("../models/Complaint");
const Leave = require("../models/Leave");

const getDashboardStats = async (req, res) => {
  try {
    if (req.user.role === "student") {
      const student = await Student.findOne({
        email: req.user.email,
      });

      if (!student) {
        return res.status(404).json({
          message: "Student profile not found",
        });
      }

      const latestComplaint = await Complaint.findOne({
        studentId: student._id,
      })
        .sort({ createdAt: -1 })
        .lean();

      const latestLeave = await Leave.findOne({
        studentId: student._id,
      })
        .sort({ createdAt: -1 })
        .lean();

      const notifications = [];

      if (latestComplaint) {
        notifications.push(`Complaint status: ${latestComplaint.status}`);
      } else {
        notifications.push("No complaint notifications yet");
      }

      if (latestLeave) {
        notifications.push(`Leave status: ${latestLeave.status}`);
      } else {
        notifications.push("No leave notifications yet");
      }

      return res.json({
        role: "student",
        roomNumber: student.roomNumber || "Not assigned",
        latestComplaintStatus:
          latestComplaint?.status || "No complaints",
        latestLeaveStatus: latestLeave?.status || "No leave requests",
        notifications,
      });
    }

    const totalStudents = await Student.countDocuments();
    const totalRooms = await Room.countDocuments();

    const rooms = await Room.find();

    const occupiedBeds = rooms.reduce(
      (total, room) => total + room.occupied,
      0
    );

    const availableBeds = rooms.reduce(
      (total, room) => total + room.available,
      0
    );

    const pendingComplaints = await Complaint.countDocuments({
      status: "Pending",
    });

    const pendingLeaves = await Leave.countDocuments({
      status: "Pending",
    });

    res.json({
      role: req.user.role,
      totalStudents,
      totalRooms,
      occupiedBeds,
      availableBeds,
      pendingComplaints,
      pendingLeaves,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};