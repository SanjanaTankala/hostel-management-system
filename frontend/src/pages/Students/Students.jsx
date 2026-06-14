import {
  useContext,
  useEffect,
  useState,
} from "react";

import Sidebar from
"../../components/layout/Sidebar";

import Navbar from
"../../components/layout/Navbar";

import { AuthContext } from "../../context/AuthContext";

import {
  getStudents,
  addStudent,
  deleteStudent,
  updateStudent,
} from "../../services/studentService";

import { assignRoom } from "../../services/studentService";

import { getRooms } from "../../services/roomService";

import { registerUser } from "../../services/adminService";


function Students() {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === "admin";

  const [students, setStudents] =
    useState([]);
  const [rooms, setRooms] =
  useState([]);

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] =
  useState(null);

  const [formData, setFormData] =
    useState({
      studentId: "",
      name: "",
      email: "",
      phone: "",
      gender: "",
      course: "",
    });

  const [accountData, setAccountData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "student",
    });

  const fetchStudents =
    async () => {

      const data =
        await getStudents();

      setStudents(data);
    };

  const fetchRooms =
  async () => {

    const data =
      await getRooms();

    setRooms(data);

  };

  useEffect(() => {
    fetchStudents();
    fetchRooms();
  }, []);

  const createAccountHandler = async (e) => {
    e.preventDefault();

    try {
      // lazy import to avoid circular issues
      const { registerUser } = await import("../../services/adminService");

      await registerUser(accountData);

      setAccountData({ name: "", email: "", password: "", role: "student" });

      fetchStudents();

      alert("User created successfully");
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const submitHandler =
    async (e) => {

      e.preventDefault();


      if (editingId) {

        await updateStudent(
            editingId,
            formData
        );

        setEditingId(null);

        } else {

        await addStudent(formData);

        }

      setFormData({
        studentId: "",
        name: "",
        email: "",
        phone: "",
        gender: "",
        course: "",
      });

      fetchStudents();
    };

  const deleteHandler =
    async (id) => {

      await deleteStudent(id);

      fetchStudents();
    };
  
    const assignRoomHandler =
  async (
    studentId,
    roomNumber
  ) => {

    try {

      const response = await assignRoom(
        studentId,
        roomNumber
      );

      fetchStudents();
      fetchRooms();

      alert(
        response.message
      );

    } catch (error) {

      alert(
        error.response.data.message
      );

    }

  };

    const searchTerm = search
      .trim()
      .toLowerCase();

    const filteredStudents =
  students.filter((student) => {
    const matchesTextField =
      (value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(searchTerm);

    const matchesGender =
      String(student.gender ?? "")
        .toLowerCase() === searchTerm;

    return (
      matchesTextField(student.studentId) ||
      matchesTextField(student.name) ||
      matchesTextField(student.email) ||
      matchesTextField(student.phone) ||
      matchesGender ||
      matchesTextField(student.course) ||
      matchesTextField(student.roomNumber)
    );
  });

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold mb-5">Students</h1>

          {isAdmin && (
            <form onSubmit={createAccountHandler} className="bg-white p-4 rounded shadow mb-5">
              <h2 className="font-semibold mb-2">Create User Account (Admin)</h2>
              <div className="grid grid-cols-4 gap-3">
                <input placeholder="Name" className="border p-2" value={accountData.name} onChange={(e)=>setAccountData({...accountData,name:e.target.value})} />
                <input placeholder="Email" className="border p-2" value={accountData.email} onChange={(e)=>setAccountData({...accountData,email:e.target.value})} />
                <input placeholder="Password" type="password" className="border p-2" value={accountData.password} onChange={(e)=>setAccountData({...accountData,password:e.target.value})} />
                <select className="border p-2" value={accountData.role} onChange={(e)=>setAccountData({...accountData,role:e.target.value})}>
                  <option value="student">Student</option>
                  <option value="warden">Warden</option>
                </select>
              </div>
              <button className="bg-green-600 text-white px-4 py-2 rounded mt-3">Create Account</button>
            </form>
          )}

          <form
            onSubmit={submitHandler}
            className="bg-white p-5 rounded shadow mb-5"
          >

            <div className="grid grid-cols-3 gap-4">

              <input
                placeholder="Student ID"
                className="border p-2"
                value={formData.studentId}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    studentId:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Name"
                className="border p-2"
                value={formData.name}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    name:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Email"
                className="border p-2"
                value={formData.email}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    email:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Phone"
                className="border p-2"
                value={formData.phone}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    phone:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Gender"
                className="border p-2"
                value={formData.gender}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    gender:
                    e.target.value,
                  })
                }
              />

              <input
                placeholder="Course"
                className="border p-2"
                value={formData.course}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    course:
                    e.target.value,
                  })
                }
              />

            </div>

            <button
              className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
            >
              {
                editingId
                    ? "Update Student"
                    : "Add Student"
                }
            </button>

          </form>

          <div className="bg-white rounded shadow">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Room</th>
                  <th>Action</th>

                </tr>

              </thead>

              <tbody>
                                <input
                type="text"
                placeholder="Search Student..."
                className="border p-2 w-full mb-4 rounded"
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                />

                {filteredStudents.map(
                  (student) => (

                  <tr
                    key={student._id}
                    className="border-b text-center"
                  >

                    <td>
                      {student.studentId}
                    </td>

                    <td>
                      {student.name}
                    </td>

                    <td>
                      {student.email}
                    </td>

                    <td>
                      {student.course}
                    </td>

                    <td>
                      {student.roomNumber ||
                        "Not Assigned"}
                    </td>

                    <td>

                      <select
                        onChange={(e) =>
                          assignRoomHandler(
                            student._id,
                            e.target.value
                          )
                        }
                        className="border p-1 mr-2"
                        defaultValue=""
                      >

                        <option value="" disabled>
                          {student.roomNumber
                            ? "Change Room"
                            : "Assign Room"}
                        </option>

                        {
                          rooms.map((room) => (

                            <option
                              key={room._id}
                              value={
                                room.roomNumber
                              }
                            >

                              {
                                room.roomNumber
                              }

                            </option>

                          ))
                        }

                      </select>

                      <button
                        onClick={() =>
                          deleteHandler(
                            student._id
                          )
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                      <button
                        onClick={() => {
                            setEditingId(student._id);

                            setFormData({
                            studentId: student.studentId,
                            name: student.name,
                            email: student.email,
                            phone: student.phone,
                            gender: student.gender,
                            course: student.course,
                            });
                        }}
                        className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                        >
                        Edit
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

export default Students;