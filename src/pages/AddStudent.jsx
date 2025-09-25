import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";
import { toast } from "react-toastify";

export default function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    dob: "",
    rollNumber: "",
    class: "",
    percentage: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/students/add", form);
      toast.success("Student added");
      setForm({
        name: "",
        age: "",
        dob: "",
        rollNumber: "",
        class: "",
        percentage: "",
      });
      navigate("/view-students");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add student");
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 py-8">
        <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10 border border-slate-100">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center sm:text-left text-sky-700">
            Add Student Details
          </h2>
          <form className="space-y-4" onSubmit={submit}>
            {[
              { name: "name", placeholder: "Name", type: "text" },
              { name: "age", placeholder: "Age", type: "number" },
              { name: "dob", placeholder: "DOB", type: "date" },
              { name: "rollNumber", placeholder: "Roll Number", type: "text" },
              { name: "class", placeholder: "Class", type: "text" },
              {
                name: "percentage",
                placeholder: "Overall Percentage",
                type: "number",
                step: "0.01",
              },
            ].map((field) => (
              <input
                key={field.name}
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
                name={field.name}
                type={field.type}
                step={field.step}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                required
              />
            ))}

            <div className="flex flex-col sm:flex-row gap-3 justify-end mt-6">
              <button
                type="button"
                onClick={() => navigate("/admin-dashboard")}
                className="rounded-md px-4 py-2 font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition duration-200"
              >
                Back
              </button>
              <button
                type="submit"
                className="rounded-md px-4 py-2 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200"
              >
                Add Student
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}