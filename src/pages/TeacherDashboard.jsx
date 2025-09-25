import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function TeacherDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 py-8">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-8 text-purple-700 text-center sm:text-left">
          Teacher Dashboard
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <button
            onClick={() => navigate("/view-students")}
            className="rounded-lg px-6 py-4 font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition duration-200 shadow-md hover:shadow-lg"
          >
            View Students
          </button>
          <button
            onClick={() => navigate("/view-students")}
            className="rounded-lg px-6 py-4 font-semibold bg-yellow-500 text-white hover:bg-yellow-600 transition duration-200 shadow-md hover:shadow-lg"
          >
            Edit Percentage
          </button>
          <button
            onClick={() => navigate("/attendance")}
            className="rounded-lg px-6 py-4 font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition duration-200 shadow-md hover:shadow-lg"
          >
            Mark Attendance
          </button>
          <button
            onClick={() => navigate("/view-attendance")}
            className="rounded-lg px-6 py-4 font-semibold bg-purple-600 text-white hover:bg-purple-700 transition duration-200 shadow-md hover:shadow-lg"
          >
            View Attendance
          </button>
        </div>
      </main>
    </div>
  );
}