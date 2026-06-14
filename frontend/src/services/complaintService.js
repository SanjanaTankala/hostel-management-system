import axios from "axios";

const API_URL =
  "https://hostel-management-backend-8c1w.onrender.com/api/complaints";

const getToken = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  };
};

export const getComplaints = async () => {
  const response = await axios.get(
    API_URL,
    getToken()
  );

  return response.data;
};

export const getMyComplaints = async () => {
  const response = await axios.get(
    `${API_URL}/my`,
    getToken()
  );

  return response.data;
};

export const createComplaint = async (
  complaintData
) => {
  const response = await axios.post(
    API_URL,
    complaintData,
    getToken()
  );

  return response.data;
};

export const updateComplaint = async (
  id,
  status
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    { status },
    getToken()
  );

  return response.data;
};