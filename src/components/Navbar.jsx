import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <header className="w-full bg-white shadow-md py-4">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 md:px-8">
        <h1 className="text-xl sm:text-2xl font-bold text-sky-700 mb-2 sm:mb-0 text-center sm:text-left">
          🎓 Welcome to StudentManagement
        </h1>

        <div className="flex flex-wrap gap-3 justify-center sm:justify-end">
          {role === "admin" && (
            <button
              onClick={() => navigate("/add-student")}
              className="rounded-md px-4 py-2 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200"
            >
              ➕ Add Student
            </button>
          )}
          <button
            onClick={() => navigate("/view-students")}
            className="rounded-md px-4 py-2 font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition duration-200"
          >
            📋 View Students
          </button>
          <button
            onClick={handleLogout}
            className="rounded-md px-4 py-2 font-semibold bg-red-500 text-white hover:bg-red-600 transition duration-200"
          >
            🔒 Logout
          </button>
        </div>
      </div>
    </header>
  );
}