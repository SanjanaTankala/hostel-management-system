import {
  useEffect,
  useState,
} from "react";

import Sidebar from
"../../components/layout/Sidebar";

import Navbar from
"../../components/layout/Navbar";

import {
  getComplaints,
  updateComplaint,
} from "../../services/complaintService";

function Complaints() {
  const [complaints, setComplaints] =
    useState([]);

  const fetchComplaints = async () => {
    const data = await getComplaints();
    setComplaints(data);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const statusChangeHandler = async (
    id,
    status
  ) => {
    await updateComplaint(id, status);
    fetchComplaints();
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-5">
            Complaints
          </h1>

          <div className="bg-white rounded shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th>Student</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr
                    key={complaint._id}
                    className="border-b text-center"
                  >
                    <td>
                      {complaint.studentId?.name ||
                        "Deleted Student"}
                      <br />
                      {complaint.studentId?.studentId ||
                        "Deleted"}
                    </td>

                    <td>{complaint.title}</td>

                    <td>{complaint.description}</td>

                    <td>
                      <select
                        className="border p-1"
                        value={complaint.status}
                        onChange={(e) =>
                          statusChangeHandler(
                            complaint._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Pending">
                          Pending
                        </option>
                        <option value="In Progress">
                          In Progress
                        </option>
                        <option value="Resolved">
                          Resolved
                        </option>
                      </select>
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

export default Complaints;