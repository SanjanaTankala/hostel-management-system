import { useEffect, useState } from "react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  getMyStudent,
} from "../../services/studentService";

function MyRoom() {
  const [student, setStudent] =
    useState(null);

  useEffect(() => {
    const fetchMyRoom = async () => {
      const data = await getMyStudent();
      setStudent(data);
    };

    fetchMyRoom();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-5">
            My Room
          </h1>

          <div className="bg-white p-6 rounded shadow">
            <p className="mb-2">
              <span className="font-semibold">
                Student:
              </span>{" "}
              {student?.name || "Not Found"}
            </p>

            <p className="mb-2">
              <span className="font-semibold">
                Student ID:
              </span>{" "}
              {student?.studentId || "Not Found"}
            </p>

            <p className="mb-2">
              <span className="font-semibold">
                Assigned Room:
              </span>{" "}
              {student?.roomNumber || "Not Assigned"}
            </p>

            <p className="mb-2">
              <span className="font-semibold">
                Course:
              </span>{" "}
              {student?.course || "-"}
            </p>

            <p>
              <span className="font-semibold">
                Phone:
              </span>{" "}
              {student?.phone || "-"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyRoom;
