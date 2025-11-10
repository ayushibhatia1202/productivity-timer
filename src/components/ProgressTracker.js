import React, { useEffect, useState } from "react";
import { TrendingUp, Clock, Award, Target } from "lucide-react";

export default function ProgressTracker({ sessions }) {
  const [stats, setStats] = useState({
    totalMinutes: 0,
    focusSessions: 0,
    streak: 0,
  });

  useEffect(() => {
    const today = new Date().setHours(0, 0, 0, 0);
    const todaySessions = sessions.filter(
      (s) => new Date(s.timestamp).setHours(0, 0, 0, 0) === today
    );

    const focusSessions = todaySessions.filter((s) => s.mode === "focus");
    const totalMinutes = Math.floor(
      focusSessions.reduce((acc, s) => acc + s.duration, 0) / 60
    );

    // Calculate streak
    let streak = 0;
    let date = new Date();
    date.setHours(0, 0, 0, 0);
    while (true) {
      const start = date.getTime();
      const end = start + 86400000;
      const has = sessions.some(
        (s) =>
          s.mode === "focus" && s.timestamp >= start && s.timestamp < end
      );
      if (has) {
        streak++;
        date.setDate(date.getDate() - 1);
      } else break;
    }

    setStats({ totalMinutes, focusSessions: focusSessions.length, streak });
  }, [sessions]);

  const dailyGoal = 120;
  const progress = Math.min((stats.totalMinutes / dailyGoal) * 100, 100);

  return (
    <div className="p-6 rounded-xl border shadow-sm bg-white/80">
      <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
        <TrendingUp className="h-5 w-5 text-teal-600" /> Progress Tracker
      </h2>

      <div className="mb-4">
        <div className="flex justify-between mb-1 text-sm">
          <span>Daily Goal</span>
          <span>
            {stats.totalMinutes} / {dailyGoal} min
          </span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full">
          <div
            className="h-3 bg-teal-500 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        {progress >= 100 && (
          <p className="text-xs text-green-600 mt-1">🎉 Goal achieved!</p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-3 text-center border rounded-lg bg-teal-50">
          <Clock className="h-5 w-5 mx-auto text-teal-600" />
          <p className="font-bold text-teal-600">{stats.totalMinutes}</p>
          <p className="text-xs text-gray-500">Minutes Today</p>
        </div>
        <div className="p-3 text-center border rounded-lg bg-blue-50">
          <Award className="h-5 w-5 mx-auto text-blue-600" />
          <p className="font-bold text-blue-600">{stats.focusSessions}</p>
          <p className="text-xs text-gray-500">Sessions</p>
        </div>
        <div className="p-3 text-center border rounded-lg bg-orange-50">
          <Target className="h-5 w-5 mx-auto text-orange-600" />
          <p className="font-bold text-orange-600">{stats.streak}</p>
          <p className="text-xs text-gray-500">Day Streak</p>
        </div>
      </div>
    </div>
  );
}
