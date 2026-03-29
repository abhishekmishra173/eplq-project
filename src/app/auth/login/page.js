"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";
import Link from "next/link";
import Alert from "@/components/Alert";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setAlert({ show: false, type: "", message: "" });
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = res.headers.get("content-type");

      // 1. Only throw a hard error if the response IS NOT JSON (e.g., HTML crash page)
      if (!contentType || !contentType.includes("application/json")) {
        const errorText = await res.text();
        console.error("Fatal Server Error:", errorText);
        setAlert({
          show: true,
          type: "error",
          message: `System Error (${res.status}): Check logs.`,
        });
        setIsLoading(false);
        return;
      }

      // 2. Parse the JSON response safely
      const data = await res.json();

      // 3. Handle both successful logins and controlled errors (like invalid passwords)
      if (res.ok && data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setAlert({
          show: true,
          type: "success",
          message: "Authenticated successfully! Redirecting...",
        });

        if (data.user.role === "ADMIN") {
          router.push("/admin/search");
        } else {
          router.push("/user/upload");
        }
      } else {
        // This will now properly display "Invalid username or password" on the screen!
        setAlert({
          show: true,
          type: "error",
          message: data.error || "Login failed",
        });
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
          Welcome Back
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

        <form onSubmit={handleLogin} className="space-y-5">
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

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#F5F5DC] font-bold rounded-xl text-gray-800 hover:bg-[#e8e8c8] hover:scale-[1.02] transition-all cursor-pointer shadow-sm mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Authenticating..." : "Login to Portal"}
          </button>
          <div className="text-right mt-2">
            <Link href="/auth/forgot-password" className="text-sm text-blue-500 font-medium hover:underline">
              Forgot Password?
            </Link>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            href="/auth/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
