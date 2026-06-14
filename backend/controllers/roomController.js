const Room = require("../models/Room");
const Student = require("../models/Student");

const syncRoomCounts = async () => {
  const rooms = await Room.find();
  const students = await Student.find({}, "roomNumber");

  const roomCounts = students.reduce((counts, student) => {
    if (student.roomNumber) {
      counts[student.roomNumber] =
        (counts[student.roomNumber] || 0) + 1;
    }

    return counts;
  }, {});

  await Promise.all(
    rooms.map(async (room) => {
      const occupied = roomCounts[room.roomNumber] || 0;
      const available = Math.max(room.capacity - occupied, 0);
      const status = available > 0 ? "Available" : "Full";

      if (
        room.occupied !== occupied ||
        room.available !== available ||
        room.status !== status
      ) {
        room.occupied = occupied;
        room.available = available;
        room.status = status;

        await room.save();
      }
    })
  );

  return rooms;
};

const addRoom = async (req, res) => {
  try {
    const roomData = {
      ...req.body,
      available: req.body.capacity,
    };

    const room =
      await Room.create(roomData);

    res.status(201).json(room);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const getRooms = async (req, res) => {

  const rooms = await syncRoomCounts();

  res.json(rooms);

};

const getRoom = async (req, res) => {

  const room =
    await Room.findById(
      req.params.id
    );

  res.json(room);

};

const updateRoom = async (
  req,
  res
) => {

  const room =
    await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

  res.json(room);

};

const deleteRoom = async (
  req,
  res
) => {

  await Room.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Room Deleted",
  });

};

module.exports = {
  addRoom,
  getRooms,
  getRoom,
  updateRoom,
  deleteRoom,
};