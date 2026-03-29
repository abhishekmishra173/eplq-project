"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";
import Link from "next/link";
import Alert from "@/components/Alert";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "USER",
  });
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setAlert({ show: false, type: "", message: "" });
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = res.headers.get("content-type");
      if (
        !res.ok ||
        !contentType ||
        !contentType.includes("application/json")
      ) {
        const errorText = await res.text();
        console.error("Server Error Response:", errorText);
        setAlert({
          show: true,
          type: "error",
          message: `Server Error (${res.status}): Check terminal logs.`,
        });
        setIsLoading(false);
        return;
      }

      const data = await res.json();
      if (data.success) {
        setAlert({
          show: true,
          type: "success",
          message: "Account created! Redirecting to login...",
        });
        setTimeout(() => router.push("/auth/login"), 1000); // Small delay to let user see success message
      } else {
        setAlert({ show: true, type: "error", message: data.error });
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Fetch failed:", error);
      setAlert({
        show: true,
        type: "error",
        message: "A network error occurred.",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white flex justify-center items-center">
      <div className="w-full max-w-md bg-sky-50 p-10 rounded-3xl shadow-xl border border-sky-100">
        <div className="flex justify-center mb-6">
          <div className="bg-white p-3 rounded-full shadow-sm">
            <Shield className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-700 to-[#d4c48a] bg-clip-text text-transparent">
          Create Account
        </h2>

        {/* Reusable Alert Component Integration */}
        {alert.show && (
          <div className="mb-6">
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert({ ...alert, show: false })}
            />
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <input
            type="text"
            placeholder="Username"
            required
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full p-4 rounded-xl border border-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm bg-white"
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-4 rounded-xl border border-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm bg-white"
          />
          <select
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full p-4 rounded-xl border border-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm bg-white text-gray-700"
          >
            <option value="USER">User (LBS Client)</option>
            <option value="ADMIN">Admin (Cloud Server)</option>
          </select>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#F5F5DC] font-bold rounded-xl text-gray-800 hover:bg-[#e8e8c8] hover:scale-[1.02] transition-all cursor-pointer shadow-sm mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
