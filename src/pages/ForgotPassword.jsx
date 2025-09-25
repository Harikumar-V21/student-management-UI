import { useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/forgot-password", { email });
      toast.success("Reset link sent to your email");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send reset link");
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 flex items-center justify-center px-4 sm:px-6 md:px-8 py-8">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center text-sky-700">
          Forgot Password
        </h2>
        <form onSubmit={submit} className="space-y-5">
          <input
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            className="w-full rounded-md px-4 py-2 font-semibold bg-sky-600 text-white hover:bg-sky-700 transition duration-200"
            type="submit"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
}