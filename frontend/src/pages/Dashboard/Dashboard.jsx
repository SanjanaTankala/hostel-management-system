import {
  useContext,
  useEffect,
  useState,
} from "react";

import {
  FiUsers,
  FiHome,
  FiCheckCircle,
  FiAlertCircle,
  FiCalendar,
  FiInbox,
} from "react-icons/fi";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { AuthContext } from "../../context/AuthContext";

import {
  getStats,
} from "../../services/dashboardService";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);

  const studentCards = [
    {
      label: "Assigned Room",
      value: stats?.roomNumber || "Not assigned",
      icon: FiHome,
      accent: "from-indigo-500 to-violet-600",
      hint: "Your current room assignment",
    },
    {
      label: "Latest Complaint Status",
      value: stats?.latestComplaintStatus || "No complaints",
      icon: FiAlertCircle,
      accent: "from-rose-500 to-red-600",
      hint: "Most recent complaint update",
    },
    {
      label: "Latest Leave Status",
      value: stats?.latestLeaveStatus || "No leave requests",
      icon: FiCalendar,
      accent: "from-fuchsia-500 to-pink-600",
      hint: "Most recent leave request update",
    },
  ];

  const adminCards = [
    {
      label: "Total Students",
      value: stats?.totalStudents,
      icon: FiUsers,
      accent: "from-cyan-500 to-blue-600",
      hint: "Registered residents",
    },
    {
      label: "Total Rooms",
      value: stats?.totalRooms,
      icon: FiHome,
      accent: "from-indigo-500 to-violet-600",
      hint: "Configured room units",
    },
    {
      label: "Occupied Beds",
      value: stats?.occupiedBeds,
      icon: FiCheckCircle,
      accent: "from-emerald-500 to-green-600",
      hint: "Beds currently in use",
    },
    {
      label: "Available Beds",
      value: stats?.availableBeds,
      icon: FiAlertCircle,
      accent: "from-amber-500 to-orange-600",
      hint: "Beds ready to assign",
    },
    {
      label: "Pending Complaints",
      value: stats?.pendingComplaints,
      icon: FiInbox,
      accent: "from-rose-500 to-red-600",
      hint: "Needs attention",
    },
    {
      label: "Pending Leaves",
      value: stats?.pendingLeaves,
      icon: FiCalendar,
      accent: "from-fuchsia-500 to-pink-600",
      hint: "Awaiting approval",
    },
  ];

  const isStudent = user?.role === "student";
  const isAdminOrWarden =
    user?.role === "admin" ||
    user?.role === "warden";

  const cards = isStudent ? studentCards : adminCards;

  useEffect(() => {
    const fetchStats = async () => {
      const data = await getStats();
      setStats(data);
    };

    fetchStats();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-slate-200">
        <Navbar />

        <div className="p-6 lg:p-8">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                {isStudent ? "Student Dashboard" : "Hostel Operations"}
              </p>
              <h1 className="text-3xl lg:text-4xl font-black text-slate-900 mt-2">
                {isStudent
                  ? "Your Room & Request Summary"
                  : "Dashboard Overview"}
              </h1>
              <p className="text-slate-600 mt-2 max-w-2xl">
                {isStudent
                  ? "View your assigned room, latest request statuses, and notifications."
                  : "A quick glance at rooms, student occupancy, and pending workflows across the hostel."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.label}
                  className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/90 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,23,42,0.12)]"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${card.accent}`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {card.label}
                      </p>
                      <p className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
                        {stats ? card.value : "—"}
                      </p>
                      <p className="mt-2 text-sm text-slate-500">
                        {card.hint}
                      </p>
                    </div>

                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${card.accent} text-white shadow-lg shadow-slate-200`}>
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>

                  {isStudent && (
                    <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      <span className={`h-2.5 w-2.5 rounded-full bg-linear-to-r ${card.accent}`} />
                      Personal information
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {isStudent && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                      Recent Notifications
                    </p>
                    <h2 className="mt-2 text-2xl font-black text-slate-900">
                      Stay informed
                    </h2>
                  </div>
                </div>

                <div className="mt-6 space-y-3 text-slate-700">
                  {stats?.notifications?.length > 0 ? (
                    stats.notifications.map((note, index) => (
                      <div
                        key={index}
                        className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700"
                      >
                        {note}
                      </div>
                    ))
                  ) : (
                    <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                      No recent notifications.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;