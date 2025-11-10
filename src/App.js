import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import all pages
import Dashboard from "./pages/Dashboard";
import Stats from "./pages/Stats";
import StudyPlanner from "./pages/StudyPlanner";
import Resources from "./pages/Resources";
import Achievements from "./pages/Achievements";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-teal-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-lg sm:text-xl font-bold">🕒 Productivity Timer</h1>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link to="/" className="hover:underline">Dashboard</Link>
          <Link to="/stats" className="hover:underline">Stats</Link>
          <Link to="/planner" className="hover:underline">Planner</Link>
          <Link to="/resources" className="hover:underline">Resources</Link>
          <Link to="/achievements" className="hover:underline">Achievements</Link>
          <Link to="/settings" className="hover:underline">Settings</Link>
        </div>
      </nav>

      {/* Page content */}
      <main className="flex-1 p-6 bg-white">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-600 text-center text-sm py-3 mt-auto">
        © {new Date().getFullYear()} StudyFlow – Stay Focused 💪
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/planner" element={<StudyPlanner />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}
