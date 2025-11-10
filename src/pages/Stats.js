import React, { useEffect, useState } from "react";
import { Clock, TrendingUp, Flame } from "lucide-react";

export default function Stats() {
  const [stats, setStats] = useState({
    totalHours: 0,
    sessions: 0,
    bestStreak: 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem("productivitySessions");
    if (saved) {
      const sessions = JSON.parse(saved).filter((s) => s.mode === "focus");
      const totalMinutes = sessions.reduce((a, b) => a + b.duration, 0) / 60;
      const totalHours = Math.round((totalMinutes / 60) * 10) / 10;
      setStats({
        totalHours,
        sessions: sessions.length,
        bestStreak: Math.min(sessions.length, 7),
      });
    }
  }, []);

  return (
    <div className="container mx-auto p-6 space-y-4">
      <h2 className="text-3xl font-bold">Statistics</h2>
      <p className="text-gray-600 mb-4">Track your productivity progress</p>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-teal-50 border rounded-lg text-center">
          <Clock className="h-6 w-6 mx-auto text-teal-600" />
          <p className="font-bold text-teal-700 text-lg">{stats.totalHours}h</p>
          <p className="text-sm text-gray-500">Total Study Time</p>
        </div>
        <div className="p-4 bg-blue-50 border rounded-lg text-center">
          <TrendingUp className="h-6 w-6 mx-auto text-blue-600" />
          <p className="font-bold text-blue-700 text-lg">{stats.sessions}</p>
          <p className="text-sm text-gray-500">Focus Sessions</p>
        </div>
        <div className="p-4 bg-orange-50 border rounded-lg text-center">
          <Flame className="h-6 w-6 mx-auto text-orange-600" />
          <p className="font-bold text-orange-700 text-lg">{stats.bestStreak}</p>
          <p className="text-sm text-gray-500">Day Streak</p>
        </div>
      </div>
    </div>
  );
}
