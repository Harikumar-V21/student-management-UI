import { useEffect, useState } from "react";
import API from "../api";
import * as XLSX from "xlsx";

export default function ViewAllAttendance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await API.get("/attendance/all");
        setRecords(res.data);
      } catch (err) {
        console.error("Error loading all attendance:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleDownloadExcel = () => {
    const data = records.map((r) => ({
      Date: new Date(r.date).toLocaleDateString(),
      "Student Name": r.student?.name,
      "Roll No": r.student?.rollNumber,
      Class: r.student?.class,
      Status: r.status,
      "Marked By": `${r.markedBy?.name} (${r.markedBy?.role})`,
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");

    XLSX.writeFile(wb, "attendance.xlsx");
  };

  const handleDownloadPdf = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8000/api/attendance/export/pdf", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to download PDF");

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = "attendance.pdf";
      link.click();
    } catch (error) {
      console.error("PDF download error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 px-4 sm:px-6 md:px-8 py-8">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-purple-700 text-center sm:text-left">
          All Students Attendance
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center sm:justify-start">
          <button
            onClick={handleDownloadExcel}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-200"
          >
            ⬇️ Export Excel
          </button>
          <button
            onClick={handleDownloadPdf}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-200"
          >
            ⬇️ Export PDF
          </button>
        </div>

        {loading ? (
          <p className="text-slate-500 text-center">Loading...</p>
        ) : records.length === 0 ? (
          <p className="text-slate-500 text-center">No records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-slate-300 rounded-lg">
              <thead className="bg-purple-600 text-white sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-left">Date</th>
                  <th className="px-4 py-2 text-left">Student Name</th>
                  <th className="px-4 py-2 text-left">Roll No</th>
                  <th className="px-4 py-2 text-left">Class</th>
                  <th className="px-4 py-2 text-center">Present</th>
                  <th className="px-4 py-2 text-center">Absent</th>
                  <th className="px-4 py-2 text-center">Leave</th>
                  <th className="px-4 py-2 text-left">Marked By</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-sky-50">
                    <td className="px-4 py-2">{new Date(r.date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{r.student?.name}</td>
                    <td className="px-4 py-2">{r.student?.rollNumber}</td>
                    <td className="px-4 py-2">{r.student?.class}</td>
                    <td className="px-4 py-2 text-center text-green-600">
                      {r.status === "Present" ? "✅" : ""}
                    </td>
                    <td className="px-4 py-2 text-center text-red-600">
                      {r.status === "Absent" ? "❌" : ""}
                    </td>
                    <td className="px-4 py-2 text-center text-yellow-600">
                      {r.status === "Leave" ? "📝" : ""}
                    </td>
                    <td className="px-4 py-2">
                      {r.markedBy?.name} ({r.markedBy?.role})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}