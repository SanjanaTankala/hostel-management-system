import { useEffect, useState } from "react";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  createComplaint,
  getMyComplaints,
} from "../../services/complaintService";

function MyComplaints() {
  const [complaints, setComplaints] =
    useState([]);
  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
    });

  useEffect(() => {
    const fetchComplaints = async () => {
      const data = await getMyComplaints();
      setComplaints(data);
    };

    fetchComplaints();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    await createComplaint(formData);

    setFormData({
      title: "",
      description: "",
    });

    const data = await getMyComplaints();
    setComplaints(data);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-5">
            My Complaints
          </h1>

          <form
            onSubmit={submitHandler}
            className="bg-white p-5 rounded shadow mb-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <input
                placeholder="Complaint Title"
                className="border p-2"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
                required
              />

              <textarea
                placeholder="Complaint Description"
                className="border p-2"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                required
              />
            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4">
              Submit Complaint
            </button>
          </form>

          <div className="bg-white rounded shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b">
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
                    <td>{complaint.title}</td>
                    <td>{complaint.description}</td>
                    <td>{complaint.status}</td>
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

export default MyComplaints;
