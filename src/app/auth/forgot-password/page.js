"use client";
import { useState } from "react";
import { Shield, KeyRound } from "lucide-react";
import Link from "next/link";
import Alert from "@/components/Alert";

export default function ForgotPassword() {
  const [form, setForm] = useState({ username: "", newPassword: "" });
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setAlert({ show: false, type: "", message: "" });
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        setAlert({
          show: true,
          type: "error",
          message: `System Error (${res.status}).`,
        });
        setIsLoading(false);
        return;
      }

      const data = await res.json();

      if (res.ok && data.success) {
        setAlert({
          show: true,
          type: "success",
          message: "Password reset! You can now log in.",
        });
        setForm({ username: "", newPassword: "" }); // Clear the form
      } else {
        setAlert({
          show: true,
          type: "error",
          message: data.error || "Reset failed.",
        });
      }
    } catch (error) {
      setAlert({
        show: true,
        type: "error",
        message: "A network error occurred.",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white flex justify-center items-center">
      <div className="w-full max-w-md bg-sky-50 p-10 rounded-3xl shadow-xl border border-sky-100">
        <div className="flex justify-center mb-6">
          <div className="bg-white p-3 rounded-full shadow-sm">
            <KeyRound className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold mb-2 text-center bg-gradient-to-r from-blue-700 to-[#d4c48a] bg-clip-text text-transparent">
          Reset Password
        </h2>
        <p className="text-center text-gray-500 mb-8 text-sm">
          Enter your username to assign a new password.
        </p>

        {alert.show && (
          <div className="mb-6">
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert({ ...alert, show: false })}
            />
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-5">
          <input
            type="text"
            placeholder="Username"
            required
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full p-4 rounded-xl border border-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm bg-white"
          />
          <input
            type="password"
            placeholder="New Password"
            required
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            className="w-full p-4 rounded-xl border border-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm bg-white"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#F5F5DC] font-bold rounded-xl text-gray-800 hover:bg-[#e8e8c8] hover:scale-[1.02] transition-all cursor-pointer shadow-sm mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Updating..." : "Reset Password"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Remembered it?{" "}
          <Link
            href="/auth/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
