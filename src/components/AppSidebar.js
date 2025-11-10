import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  TrendingUp,
  Calendar,
  BookOpen,
  Trophy,
  Settings,
} from "lucide-react";

const Sidebar = () => {
  const menu = [
    { name: "Dashboard", path: "/", icon: <Home className="w-5 h-5" /> },
    { name: "Stats", path: "/stats", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Study Planner", path: "/planner", icon: <Calendar className="w-5 h-5" /> },
    { name: "Resources", path: "/resources", icon: <BookOpen className="w-5 h-5" /> },
    { name: "Achievements", path: "/achievements", icon: <Trophy className="w-5 h-5" /> },
    { name: "Settings", path: "/settings", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 h-screen bg-[#f8fbfd] border-r border-gray-200 fixed left-0 top-0 flex flex-col justify-between shadow-sm">
      <div>
        <div className="px-6 py-6 border-b border-gray-100">
          <h1 className="text-xl font-bold text-[#0ea5e9]">StudyFlow</h1>
          <p className="text-sm text-gray-500 mt-1">
            Your Personal Productivity Companion
          </p>
        </div>

        <nav className="mt-4 flex-1 px-4 space-y-2">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive
                    ? "bg-[#ccf5f6] text-[#14b8a6]"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="bg-gradient-to-r from-teal-400 to-cyan-400 text-white text-center py-4 m-4 rounded-lg shadow-md">
        <p className="text-xs font-medium opacity-90">Today's Progress</p>
        <p className="text-2xl font-bold">
          {localStorage.getItem("todayMinutes") || "0"}m
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
