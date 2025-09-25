import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", role: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (form.role !== res.data.role) {
        toast.error("Selected role does not match your account role");
        return;
      }

      toast.success("Login successful!");

      if (res.data.role === "admin") navigate("/admin-dashboard");
      else if (res.data.role === "teacher") navigate("/teacher-dashboard");
      else navigate("/student-dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 bg-sky-50 text-slate-800">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Login</h2>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
            name="password"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-700">Select Role</p>
            <div className="flex flex-col sm:flex-row sm:gap-4">
              {["admin", "teacher", "student"].map((role) => (
                <label key={role} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="role"
                    value={role}
                    checked={form.role === role}
                    onChange={handleChange}
                    required
                  />
                  <span className="capitalize">{role}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            className="w-full rounded-md px-4 py-2 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200"
            type="submit"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="text-sky-600 underline">
              Register
            </Link>
          </p>
          <p className="mt-2">
            <Link to="/forgot-password" className="text-sky-600 underline">
              Forgot Password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}