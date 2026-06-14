const Room = require("../models/Room");
const Student = require("../models/Student");

const addStudent = async (req, res) => {
  try {

    const student =
      await Student.create(req.body);

    res.status(201).json(student);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const getStudents = async (req, res) => {

  const students =
    await Student.find();

  res.json(students);

};

const getMyStudent = async (req, res) => {

  const student = await Student.findOne({
    email: req.user.email,
  });

  if (!student) {
    return res.status(404).json({
      message: "Student profile not found",
    });
  }

  res.json(student);

};

const getStudent = async (req, res) => {

  const student =
    await Student.findById(
      req.params.id
    );

  res.json(student);

};

const updateStudent = async (
  req,
  res
) => {

  const student =
    await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

  res.json(student);

};


const deleteStudent = async (
  req,
  res
) => {

  await Student.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Student Deleted",
  });

};


const assignRoom = async (
  req,
  res
) => {

  try {

    const { roomNumber } =
      req.body;

    const hadExistingRoom =
      Boolean(
        (await Student.findById(
          req.params.id
        ))?.roomNumber
      );

    const student =
      await Student.findById(
        req.params.id
      );

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.roomNumber === roomNumber) {
      return res.status(400).json({
        message:
          "Student already assigned to this room",
      });
    }

    const room =
      await Room.findOne({
        roomNumber,
      });

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    if (
      room.available <= 0
    ) {
      return res.status(400).json({
        message: "Room Full",
      });
    }

    if (student.roomNumber) {
      const oldRoom =
        await Room.findOne({
          roomNumber: student.roomNumber,
        });

      if (oldRoom) {
        oldRoom.occupied = Math.max(
          oldRoom.occupied - 1,
          0
        );
        oldRoom.available = Math.max(
          oldRoom.available + 1,
          0
        );

        await oldRoom.save();
      }
    }

    student.roomNumber =
      room.roomNumber;

    await student.save();

    room.occupied += 1;
    room.available -= 1;

    await room.save();

    const message = hadExistingRoom
      ? "Room Changed Successfully"
      : "Room Assigned Successfully";

    res.json({
      message,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};


module.exports = {
  addStudent,
  getStudents,
  getMyStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  assignRoom,
};