import axios from "axios";

const API_URL =
  "https://hostel-management-backend-8c1w.onrender.com/api/students";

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

export const getStudents =
  async () => {
    const response =
      await axios.get(
        API_URL,
        getToken()
      );

    return response.data;
  };

export const getMyStudent =
  async () => {
    const response =
      await axios.get(
        `${API_URL}/my`,
        getToken()
      );

    return response.data;
  };

export const addStudent =
  async (studentData) => {
    const response =
      await axios.post(
        API_URL,
        studentData,
        getToken()
      );

    return response.data;
  };

export const deleteStudent =
  async (id) => {
    const response =
      await axios.delete(
        `${API_URL}/${id}`,
        getToken()
      );

    return response.data;
  };

export const updateStudent =
  async (id, studentData) => {

    const response =
      await axios.put(
        `${API_URL}/${id}`,
        studentData,
        getToken()
      );

    return response.data;
  };

  export const assignRoom = async (
  studentId,
  roomNumber
) => {

  const response =
    await axios.put(
      `${API_URL}/assign-room/${studentId}`,
      { roomNumber },
      getToken()
    );

  return response.data;
};