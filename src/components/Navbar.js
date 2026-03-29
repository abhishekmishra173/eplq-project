"use client";
import Link from "next/link";
import { Shield, User } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [activeUser, setActiveUser] = useState(null);
  const pathname = usePathname();

  // Check if user is logged in whenever the route changes
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setActiveUser(JSON.parse(storedUser));
    } else {
      setActiveUser(null);
    }
  }, [pathname]);

  return (
    <nav className="bg-white border-b border-gray-100 px-8 py-5 flex justify-between items-center shadow-sm sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-3 cursor-pointer group">
        <div className="bg-sky-50 p-2 rounded-lg group-hover:bg-sky-100 transition-colors">
          <Shield className="text-blue-600 w-7 h-7" />
        </div>
        <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-700 to-blue-400 bg-clip-text text-transparent tracking-tight">
          EPLQ System
        </span>
      </Link>

      <div className="flex items-center gap-4">
        {activeUser ? (
          // Show this if logged in
          <div className="flex items-center gap-2 px-4 py-2 bg-sky-50 rounded-lg text-blue-700 font-semibold border border-sky-100">
            <User className="w-5 h-5" />
            <span>{activeUser.username}</span>
          </div>
        ) : (
          // Show this if NOT logged in
          <>
            <Link href="/auth/login">
              <button className="px-6 py-2.5 rounded-xl font-semibold text-gray-600 hover:text-blue-600 hover:bg-sky-50 transition-all duration-200 cursor-pointer">
                Login
              </button>
            </Link>

            <Link href="/auth/register">
              <button className="px-6 py-2.5 bg-[#F5F5DC] text-gray-800 font-bold rounded-xl hover:bg-[#e8e8c8] hover:shadow-md transition-all duration-200 cursor-pointer">
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
