import axios from "axios";

const API_URL =
  "https://hostel-management-backend-8c1w.onrender.com/api/leaves";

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

export const getLeaves = async () => {
  const response = await axios.get(
    API_URL,
    getToken()
  );

  return response.data;
};

export const getMyLeaves = async () => {
  const response = await axios.get(
    `${API_URL}/my`,
    getToken()
  );

  return response.data;
};

export const createLeave = async (
  leaveData
) => {
  const response = await axios.post(
    API_URL,
    leaveData,
    getToken()
  );

  return response.data;
};

export const updateLeave = async (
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