import React from "react";
import { Menu, LayoutDashboard, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../Store/useAuthStore";

export default function Navbar() {
  const {logout,authUser} = useAuthStore();
  return (
    <nav className="w-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 shadow-lg p-4 flex items-center justify-between">
      {/* Left - Logo */}
      <div className="flex items-center gap-2 text-white font-bold text-xl">
        <Menu className="w-6 h-6" />
        <span>MyApp</span>
      </div>

      {/* Right - Links */}
     {authUser && (
       <div className="flex items-center gap-6 text-white font-semibold">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          <LayoutDashboard className="w-5 h-5" /> Dashboard
        </Link>

        <button
          onClick={logout}
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </div>
     )
     }
    </nav>
  );
}