import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 py-8">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-8 text-green-700 text-center sm:text-left">
          Student Dashboard
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <button
            onClick={() => navigate("/view-students")}
            className="rounded-lg px-6 py-4 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200 shadow-md hover:shadow-lg"
          >
            View My Details
          </button>
        </div>
      </main>
    </div>
  );
}