import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";
import { toast } from "react-toastify";

export default function ResetPassword() {
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/auth/reset-password/${token}`, { newPassword });
      toast.success("Password reset. Please login.");
      navigate("/");
    } catch {
      toast.error("Reset failed or link expired");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 bg-sky-50 text-slate-800">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center">Reset Password</h2>
        <form onSubmit={submit} className="space-y-5">
          <input
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
            placeholder="New password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button
            className="w-full rounded-md px-4 py-2 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200"
            type="submit"
          >
            Reset
          </button>
        </form>
      </div>
    </div>
  );
}