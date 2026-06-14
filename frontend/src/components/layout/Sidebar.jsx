import { Link } from "react-router-dom";

function Sidebar() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const role = user?.role;

  const adminWardenMenu = [
    {
      label: "Dashboard",
      to: "/dashboard",
    },
    {
      label: "Students",
      to: "/students",
    },
    {
      label: "Rooms",
      to: "/rooms",
    },
    {
      label: "Complaints",
      to: "/complaints",
    },
    {
      label: "Leaves",
      to: "/leaves",
    },
  ];

  const studentMenu = [
    {
      label: "Dashboard",
      to: "/dashboard",
    },
    {
      label: "My Room",
      to: "/my-room",
    },
    {
      label: "My Complaints",
      to: "/my-complaints",
    },
    {
      label: "My Leaves",
      to: "/my-leaves",
    },
  ];

  const menuItems =
    role === "student"
      ? studentMenu
      : adminWardenMenu;

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen p-5">

      <h2 className="text-2xl font-bold mb-8">
        HostelMS
      </h2>

      <div className="flex flex-col gap-4">
        {menuItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
          >
            {item.label}
          </Link>
        ))}

      </div>
    </div>
  );
}

export default Sidebar;