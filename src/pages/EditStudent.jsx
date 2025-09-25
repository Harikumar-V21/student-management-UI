import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api";
import { toast } from "react-toastify";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [form, setForm] = useState({
    name: "",
    age: "",
    dob: "",
    rollNumber: "",
    class: "",
    percentage: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get(`/students/${id}`);
        setForm(res.data);
      } catch {
        toast.error("Failed to load student");
        navigate("/view-students");
      }
    };
    load();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = role === "teacher" ? { percentage: form.percentage } : form;
      await API.put(`/students/edit/${id}`, payload);
      toast.success("Updated successfully");
      navigate("/view-students");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 py-8">
        <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10 border border-slate-100">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center sm:text-left text-green-700">
            {role === "teacher" ? "Update Percentage" : "Edit Student"}
          </h2>

          <form className="space-y-4" onSubmit={submit}>
            {[
              { name: "name", type: "text", disabled: role === "teacher" },
              { name: "age", type: "number", disabled: role === "teacher" },
              {
                name: "dob",
                type: "date",
                disabled: role === "teacher",
                value: form.dob ? form.dob.split("T")[0] : "",
              },
              { name: "rollNumber", type: "text", disabled: role === "teacher" },
              { name: "class", type: "text", disabled: role === "teacher" },
              {
                name: "percentage",
                type: "number",
                step: "0.01",
                disabled: false,
              },
            ].map((field) => (
              <input
                key={field.name}
                className={`w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none ${
                  field.name === "percentage"
                    ? "focus:ring-green-400"
                    : "focus:ring-sky-400"
                } disabled:bg-slate-100`}
                name={field.name}
                type={field.type}
                step={field.step}
                value={field.value ?? form[field.name]}
                onChange={handleChange}
                disabled={field.disabled}
                required={field.name === "percentage"}
              />
            ))}

            <div className="flex flex-col sm:flex-row gap-3 justify-end mt-6">
              <button
                type="button"
                onClick={() => navigate("/view-students")}
                className="rounded-md px-4 py-2 font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md px-4 py-2 font-semibold bg-green-600 text-white hover:bg-green-700 transition duration-200"
              >
                {role === "teacher" ? "Update Percentage" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}