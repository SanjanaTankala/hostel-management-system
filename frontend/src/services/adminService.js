import axios from "axios";

const API_URL = "https://hostel-management-backend-8c1w.onrender.com/api/auth";

const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  };
};

export const registerUser = async (userData) => {
  const response = await axios.post(
    `${API_URL}/register`,
    userData,
    getToken()
  );

  return response.data;
};

export default { registerUser };
