import { useState, useEffect } from "react";
import API from "../api";
import { toast } from "react-toastify";

const Attendance = () => {
  const [date, setDate] = useState("");
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.get("/students/getAll");
        setStudents(res.data);
      } catch (err) {
        console.error("Failed to fetch students:", err);
        toast.error("❌ Failed to load students");
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleStatusChange = (studentId, status) => {
    setRecords((prev) => {
      const exists = prev.find((r) => r.studentId === studentId);
      if (exists) {
        return prev.map((r) =>
          r.studentId === studentId ? { ...r, status } : r
        );
      } else {
        return [...prev, { studentId, status }];
      }
    });
  };

  const handleSubmit = async () => {
    if (!date || records.length === 0) {
      toast.warn("⚠️ Please select a date and mark attendance for students");
      return;
    }

    try {
      await API.post("/attendance/mark", { date, records });
      toast.success("✅ Attendance submitted successfully!");
      setRecords([]);
    } catch (err) {
      console.error("Error submitting attendance:", err);
      toast.error("❌ Failed to submit attendance");
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 px-4 sm:px-6 md:px-8 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-indigo-700 text-center sm:text-left">
          🕒 Mark Attendance
        </h1>

        <label className="block mb-6">
          <span className="text-slate-700 font-medium">Select Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 block w-full border border-slate-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </label>

        {loading ? (
          <p className="text-slate-500 text-center">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="text-slate-500 text-center">No students found.</p>
        ) : (
          <div className="space-y-4">
            {students.map((student) => {
              const selectedStatus =
                records.find((r) => r.studentId === student._id)?.status || "";

              return (
                <div
                  key={student._id}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center border p-4 rounded-lg shadow-sm bg-slate-50"
                >
                  <span className="font-medium text-slate-800 mb-2 sm:mb-0">
                    {student.name} ({student.rollNumber})
                  </span>

                  <div className="flex flex-wrap gap-4">
                    {["Present", "Absent", "Leave"].map((status) => (
                      <label key={status} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`status-${student._id}`}
                          value={status}
                          checked={selectedStatus === status}
                          onChange={() =>
                            handleStatusChange(student._id, status)
                          }
                        />
                        <span>{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={handleSubmit}
          className="mt-8 w-full sm:w-auto bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition duration-200 font-semibold"
        >
          Submit Attendance
        </button>
      </div>
    </div>
  );
};

export default Attendance;