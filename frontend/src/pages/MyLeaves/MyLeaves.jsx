import { useEffect, useState } from "react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  createLeave,
  getMyLeaves,
} from "../../services/leaveService";

function MyLeaves() {
  const [leaves, setLeaves] =
    useState([]);
  const [formData, setFormData] =
    useState({
      fromDate: "",
      toDate: "",
      reason: "",
    });

  useEffect(() => {
    const fetchLeaves = async () => {
      const data = await getMyLeaves();
      setLeaves(data);
    };

    fetchLeaves();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    await createLeave(formData);

    setFormData({
      fromDate: "",
      toDate: "",
      reason: "",
    });

    const data = await getMyLeaves();
    setLeaves(data);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-5">
            My Leaves
          </h1>

          <form
            onSubmit={submitHandler}
            className="bg-white p-5 rounded shadow mb-5"
          >
            <div className="grid grid-cols-3 gap-4">
              <input
                type="date"
                className="border p-2"
                value={formData.fromDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    fromDate: e.target.value,
                  })
                }
                required
              />

              <input
                type="date"
                className="border p-2"
                value={formData.toDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    toDate: e.target.value,
                  })
                }
                required
              />

              <input
                placeholder="Reason"
                className="border p-2"
                value={formData.reason}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    reason: e.target.value,
                  })
                }
                required
              />
            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4">
              Apply Leave
            </button>
          </form>

          <div className="bg-white rounded shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {leaves.map((leave) => (
                  <tr
                    key={leave._id}
                    className="border-b text-center"
                  >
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

                    <td>{leave.reason}</td>
                    <td>{leave.status}</td>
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

export default MyLeaves;
