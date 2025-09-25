import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";
import { toast } from "react-toastify";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/students/getAll");
        setCount(Array.isArray(res.data) ? res.data.length : 0);
      } catch (err) {
        setCount(0);
        toast.error("Failed to load summary");
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 py-8">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-8 text-sky-700 text-center sm:text-left">
          Admin Dashboard
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-lg transition duration-200">
            <div className="text-sm text-slate-500">Total Students</div>
            <div className="text-3xl font-bold mt-2 text-sky-700">{count}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <button
            onClick={() => navigate("/add-student")}
            className="rounded-lg px-6 py-4 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200 shadow hover:shadow-md"
          >
            ➕ Add Student
          </button>
          <button
            onClick={() => navigate("/view-students")}
            className="rounded-lg px-6 py-4 font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition duration-200 shadow hover:shadow-md"
          >
            📋 View Students
          </button>
          <button
            onClick={() => navigate("/attendance")}
            className="rounded-lg px-6 py-4 font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition duration-200 shadow hover:shadow-md"
          >
            🕒 Mark Attendance
          </button>
          <button
            onClick={() => navigate("/view-attendance")}
            className="rounded-lg px-6 py-4 font-semibold bg-purple-600 text-white hover:bg-purple-700 transition duration-200 shadow hover:shadow-md"
          >
            📊 View Attendance
          </button>
        </div>
      </main>
    </div>
  );
}