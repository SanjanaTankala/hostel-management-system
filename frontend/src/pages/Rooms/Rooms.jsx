import {
  useEffect,
  useState,
} from "react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  getRooms,
  addRoom,
  deleteRoom,
} from "../../services/roomService";

function Rooms() {

  const [rooms, setRooms] =
    useState([]);

  const [formData, setFormData] =
    useState({
      roomNumber: "",
      floor: "",
      capacity: "",
    });

  const fetchRooms =
    async () => {

      const data =
        await getRooms();

      setRooms(data);
    };

  useEffect(() => {
    fetchRooms();
  }, []);

  const submitHandler =
    async (e) => {

      e.preventDefault();

      await addRoom(formData);

      setFormData({
        roomNumber: "",
        floor: "",
        capacity: "",
      });

      fetchRooms();
    };

  const deleteHandler =
    async (id) => {

      await deleteRoom(id);

      fetchRooms();
    };

  const totalRooms =
    rooms.length;

  const totalBeds =
    rooms.reduce(
      (acc, room) =>
        acc + room.capacity,
      0
    );

  const availableBeds =
    rooms.reduce(
      (acc, room) =>
        acc + room.available,
      0
    );

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold mb-5">
            Room Management
          </h1>

          <div className="grid grid-cols-3 gap-5 mb-6">

            <div className="bg-white p-5 rounded shadow">
              <h3>Total Rooms</h3>
              <p className="text-2xl font-bold">
                {totalRooms}
              </p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3>Total Beds</h3>
              <p className="text-2xl font-bold">
                {totalBeds}
              </p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3>Available Beds</h3>
              <p className="text-2xl font-bold">
                {availableBeds}
              </p>
            </div>

          </div>

          <form
            onSubmit={submitHandler}
            className="bg-white p-5 rounded shadow mb-5"
          >

            <div className="grid grid-cols-3 gap-4">

              <input
                placeholder="Room Number"
                className="border p-2"
                value={formData.roomNumber}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    roomNumber:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Floor"
                className="border p-2"
                value={formData.floor}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    floor:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Capacity"
                className="border p-2"
                value={formData.capacity}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    capacity:
                    e.target.value,
                  })
                }
              />

            </div>

            <button
              className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
            >
              Add Room
            </button>

          </form>

          <div className="bg-white rounded shadow">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th>Room</th>
                  <th>Floor</th>
                  <th>Capacity</th>
                  <th>Occupied</th>
                  <th>Available</th>
                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {rooms.map(
                  (room) => (

                  <tr
                    key={room._id}
                    className="border-b text-center"
                  >

                    <td>
                      {room.roomNumber}
                    </td>

                    <td>
                      {room.floor}
                    </td>

                    <td>
                      {room.capacity}
                    </td>

                    <td>
                      {room.occupied}
                    </td>

                    <td>
                      {room.available}
                    </td>

                    <td>

                      <button
                        onClick={() =>
                          deleteHandler(
                            room._id
                          )
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}
              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Rooms;