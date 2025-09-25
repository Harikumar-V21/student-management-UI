import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

export default function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState({ rollNumber: "", name: "" });
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchStudents();
  }, [role]);

  const fetchStudents = async () => {
    try {
      let res;
      if (role === "admin" || role === "teacher") {
        res = await API.get("/students/getAll");
        setStudents(Array.isArray(res.data) ? res.data : []);
      } else {
        res = await API.get("/students/me");
        setStudents(res.data ? [res.data] : []);
      }
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch students");
      setStudents([]);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const rollNumber = (search.rollNumber || "").trim();
    const name = (search.name || "").trim();

    if (rollNumber === "" && name === "") {
      fetchStudents();
      return;
    }

    if (!(role === "admin" || role === "teacher")) return;

    try {
      const res = await API.get("/students/search", {
        params: {
          ...(rollNumber ? { rollNumber } : {}),
          ...(name ? { name } : {}),
        },
      });

      setStudents(Array.isArray(res.data) ? res.data : []);
      setError(res.data?.length ? "" : "No students found");
    } catch (err) {
      console.error("Search error:", err);
      setError(err.response?.data?.message || "Search failed");
      setStudents([]);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await API.delete(`/students/delete/${id}`);
      toast.success("Student deleted");
      fetchStudents();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 text-slate-800">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 py-8">
        <h2 className="text-3xl sm:text-4xl font-semibold text-sky-700 mb-8 text-center sm:text-left">
          Students List
        </h2>

        {(role === "admin" || role === "teacher") && (
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row flex-wrap gap-3 mb-6 items-center justify-center sm:justify-start"
          >
            <input
              type="text"
              placeholder="Search by Roll Number"
              value={search.rollNumber}
              onChange={(e) => setSearch({ ...search, rollNumber: e.target.value })}
              className="w-full sm:w-64 px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-400"
            />
            <input
              type="text"
              placeholder="Search by Name"
              value={search.name}
              onChange={(e) => setSearch({ ...search, name: e.target.value })}
              className="w-full sm:w-64 px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-400"
            />
            <button
              type="submit"
              className="bg-sky-600 text-white px-4 py-2 rounded-md hover:bg-sky-700 transition duration-200"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => {
                setSearch({ rollNumber: "", name: "" });
                fetchStudents();
              }}
              className="bg-gray-300 px-4 py-2 rounded-md hover:bg-gray-400 transition duration-200"
            >
              Reset
            </button>
          </form>
        )}

        {error && <div className="mb-4 text-center text-red-600">{error}</div>}

        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="min-w-full text-sm">
            <thead className="bg-sky-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Roll No</th>
                <th className="px-4 py-3 text-left">Age</th>
                <th className="px-4 py-3 text-left">DOB</th>
                <th className="px-4 py-3 text-left">Class</th>
                <th className="px-4 py-3 text-left">Percentage</th>
                {(role === "admin" || role === "teacher") && (
                  <th className="px-4 py-3 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((s) => (
                  <tr key={s._id} className="border-b last:border-0 hover:bg-sky-50">
                    <td className="px-4 py-3">{s.name}</td>
                    <td className="px-4 py-3">{s.rollNumber}</td>
                    <td className="px-4 py-3">{s.age}</td>
                    <td className="px-4 py-3">{new Date(s.dob).toLocaleDateString()}</td>
                    <td className="px-4 py-3">{s.class}</td>
                    <td className="px-4 py-3">{s.percentage ?? "-"}</td>
                    {(role === "admin" || role === "teacher") && (
                      <td className="px-4 py-3 space-x-2">
                        <button
                          onClick={() => navigate(`/edit/${s._id}`)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                        >
                          {role === "teacher" ? "Edit Percentage" : "Edit"}
                        </button>
                        {role === "admin" && (
                          <button
                            onClick={() => handleDelete(s._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={(role === "admin" || role === "teacher") ? 7 : 6}
                    className="px-4 py-8 text-center text-slate-500"
                  >
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition duration-200"
          >
            Back
          </button>
        </div>
      </main>
    </div>
  );
}