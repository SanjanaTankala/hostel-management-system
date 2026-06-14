import axios from "axios";

const API_URL =
  "https://hostel-management-backend-8c1w.onrender.com/api/rooms";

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

export const getRooms =
  async () => {
    const response =
      await axios.get(
        API_URL,
        getToken()
      );

    return response.data;
  };

export const addRoom =
  async (roomData) => {
    const response =
      await axios.post(
        API_URL,
        roomData,
        getToken()
      );

    return response.data;
  };

export const deleteRoom =
  async (id) => {
    const response =
      await axios.delete(
        `${API_URL}/${id}`,
        getToken()
      );

    return response.data;
  };


