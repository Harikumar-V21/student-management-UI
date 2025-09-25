import { useEffect, useState } from "react";
import API from "../api";

export default function ViewAttendance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const studentId = JSON.parse(localStorage.getItem("user"))?._id;

  useEffect(() => {
    const fetchMine = async () => {
      try {
        const res = await API.get(`/attendance/${studentId}`);
        setRecords(res.data.attendance || res.data || []);
      } catch (err) {
        console.error("Error loading attendance:", err);
      } finally {
        setLoading(false);
      }
    };

    if (studentId) fetchMine();
  }, [studentId]);

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 px-4 sm:px-6 md:px-8 py-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-indigo-700 text-center sm:text-left">
          📊 My Attendance
        </h2>

        {loading ? (
          <p className="text-slate-500 text-center">Loading...</p>
        ) : records.length === 0 ? (
          <p className="text-slate-500 text-center">No records found.</p>
        ) : (
          <div className="space-y-4">
            {records.map((r, i) => (
              <div
                key={r._id || i}
                className="border border-slate-200 p-4 rounded-lg bg-slate-50 shadow-sm hover:shadow-md transition duration-200"
              >
                <div className="flex flex-col sm:flex-row justify-between gap-2">
                  <span>
                    <strong>Date:</strong>{" "}
                    {new Date(r.date).toLocaleDateString()}
                  </span>
                  <span>
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        r.status === "Present"
                          ? "text-green-600"
                          : r.status === "Absent"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }
                    >
                      {r.status}
                    </span>
                  </span>
                </div>
                <div className="text-sm text-slate-500 mt-2">
                  Marked by: {r.markedBy?.name || "Unknown"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}