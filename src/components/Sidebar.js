"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, FileText, Settings, LogOut } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { name: "Spatial Query", href: "/admin/search", icon: Search },
    { name: "System Logs", href: "/admin/logs", icon: FileText },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user"); // Clear the session
    router.push("/auth/login"); // Redirect to login
  };

  return (
    <aside className="w-64 bg-sky-50 border-r border-sky-100 min-h-[calc(100vh-80px)] p-6 hidden md:flex flex-col">
      <h3 className="font-extrabold text-gray-500 mb-8 uppercase tracking-wider text-xs">
        Admin Dashboard
      </h3>

      <nav className="flex-1 space-y-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-bold shadow-sm"
                  : "text-gray-600 hover:bg-white hover:text-blue-600"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-auto w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors font-semibold border border-transparent hover:border-red-100 cursor-pointer"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </aside>
  );
}
