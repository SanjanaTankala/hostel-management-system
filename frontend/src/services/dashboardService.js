import axios from "axios";

const API_URL =
"http://localhost:5000/api/dashboard";

const getToken = () => {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  return {
    headers: {
      Authorization:
      `Bearer ${user.token}`,
    },
  };
};

export const getStats =
async () => {

  const response =
    await axios.get(
      `${API_URL}/stats`,
      getToken()
    );

  return response.data;
};