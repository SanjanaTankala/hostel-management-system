import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Navbar() {

  const navigate = useNavigate();

  const { user, setUser } = useContext(AuthContext);

  const logoutHandler = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="h-16 bg-white shadow flex justify-between items-center px-6">

      <h2 className="font-bold text-xl">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <div>

          <p className="font-semibold">
            {user?.name}
          </p>

          <p className="text-sm text-gray-500">
            {user?.role}
          </p>

        </div>

        <button
          onClick={logoutHandler}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;