import { useState, useEffect } from "react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  getLeaves,
  updateLeave,
} from "../../services/leaveService";

function Leaves() {

  const [leaves, setLeaves] =
    useState([]);

  const fetchData = async () => {
    const leaveData =
      await getLeaves();

    setLeaves(leaveData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const approveLeave = async (id) => {

    await updateLeave(id, "Approved");

    fetchData();
  };

  const rejectLeave = async (id) => {

    await updateLeave(id, "Rejected");

    fetchData();
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-5">
            Leave Management
          </h1>

          <div className="bg-white rounded shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th>Student</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {leaves.map((leave) => (
                  <tr
                    key={leave._id}
                    className="border-b text-center"
                  >
                    <td>
                      {leave.studentId?.name ||
                        "Deleted Student"}
                    </td>

                    <td>
                      {new Date(
                        leave.fromDate
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      {new Date(
                        leave.toDate
                      ).toLocaleDateString()}
                    </td>

                    <td>{leave.status}</td>

                    <td>
                      {leave.status ===
                      "Pending" && (
                        <>
                          <button
                            onClick={() =>
                              approveLeave(
                                leave._id
                              )
                            }
                            className="bg-green-500 text-white px-2 py-1 rounded mr-2"
                          >
                            Approve
                          </button>

                          <button
                            onClick={() =>
                              rejectLeave(
                                leave._id
                              )
                            }
                            className="bg-red-500 text-white px-2 py-1 rounded"
                          >
                            Reject
                          </button>
                        </>
                      )}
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

export default Leaves;