import { useState, useContext } from "react";
import axios from "axios";
import {
  useNavigate,
} from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Login() {

  const navigate =
    useNavigate();

  const { setUser } = useContext(AuthContext);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const submitHandler =
    async (e) => {

      e.preventDefault();

      try {

        const { data } =
          await axios.post(
            "https://hostel-management-backend-8c1w.onrender.com/api/auth/login",
            {
              email,
              password,
            }
          );

        localStorage.setItem(
          "user",
          JSON.stringify(data)
        );

        // update AuthContext so components refresh immediately
        setUser(data);

        navigate("/dashboard");

      } catch (error) {

        alert(
          error.response.data.message
        );

      }
    };

  return (
    <div className="min-h-screen flex justify-center items-center">

      <form
        onSubmit={submitHandler}
        className="w-96 p-6 shadow rounded"
      >

        <h1 className="text-3xl font-bold mb-5">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="bg-black text-white w-full p-2"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;