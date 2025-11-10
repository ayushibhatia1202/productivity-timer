import React, { useState, useEffect } from "react";
import {
  Trophy,
  Star,
  Target,
  Flame,
  Clock,
  TrendingUp,
  Award,
  Zap,
} from "lucide-react";

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    const savedSessions = localStorage.getItem("productivitySessions");
    const sessions = savedSessions ? JSON.parse(savedSessions) : [];
    const focusSessions = sessions.filter((s) => s.mode === "focus");

    const totalMinutes =
      focusSessions.reduce((acc, s) => acc + s.duration, 0) / 60;
    const totalSessions = focusSessions.length;

    // Calculate streak
    let streak = 0;
    let checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);

    while (true) {
      const dayStart = checkDate.getTime();
      const dayEnd = dayStart + 24 * 60 * 60 * 1000;
      const hasSessions = sessions.some(
        (s) =>
          s.mode === "focus" &&
          s.timestamp >= dayStart &&
          s.timestamp < dayEnd
      );
      if (hasSessions) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else break;
    }

    const list = [
      {
        id: "first_session",
        title: "Getting Started",
        description: "Complete your first focus session",
        icon: Star,
        unlocked: totalSessions >= 1,
        progress: Math.min(totalSessions, 1),
        max: 1,
      },
      {
        id: "10_sessions",
        title: "Consistent Learner",
        description: "Complete 10 focus sessions",
        icon: Target,
        unlocked: totalSessions >= 10,
        progress: Math.min(totalSessions, 10),
        max: 10,
      },
      {
        id: "1_hour",
        title: "Hour of Power",
        description: "Study for 1 hour total",
        icon: Clock,
        unlocked: totalMinutes >= 60,
        progress: Math.min(totalMinutes, 60),
        max: 60,
      },
      {
        id: "3_day_streak",
        title: "Building Habits",
        description: "Maintain a 3-day study streak",
        icon: Flame,
        unlocked: streak >= 3,
        progress: Math.min(streak, 3),
        max: 3,
      },
      {
        id: "10_hours",
        title: "Dedicated Scholar",
        description: "Study for 10 hours total",
        icon: TrendingUp,
        unlocked: totalMinutes >= 600,
        progress: Math.min(totalMinutes, 600),
        max: 600,
      },
      {
        id: "Legend",
        title: "Legendary Focus",
        description: "Complete 100 sessions",
        icon: Trophy,
        unlocked: totalSessions >= 100,
        progress: Math.min(totalSessions, 100),
        max: 100,
      },
    ];

    setAchievements(list);
  }, []);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-1">Achievements</h2>
        <p className="text-gray-600">
          Track your milestones and celebrate your progress 🎯
        </p>
      </div>

      <div className="p-6 mb-6 rounded-xl bg-gradient-to-r from-teal-600 to-green-500 text-white shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold">
              {unlockedCount} / {achievements.length}
            </h3>
            <p className="opacity-90 text-sm">Achievements Unlocked</p>
          </div>
          <Trophy className="h-10 w-10 opacity-80" />
        </div>
        <div className="w-full bg-white/30 h-3 rounded-full">
          <div
            className="bg-white h-3 rounded-full"
            style={{
              width: `${(unlockedCount / achievements.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((ach, i) => {
          const Icon = ach.icon;
          return (
            <div
              key={ach.id}
              className={`p-6 rounded-xl border shadow-sm transition-all duration-200 ${
                ach.unlocked
                  ? "bg-teal-50 border-teal-300"
                  : "bg-gray-50 border-gray-200 opacity-70"
              }`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`p-3 rounded-lg ${
                    ach.unlocked
                      ? "bg-teal-100 text-teal-700"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                {ach.unlocked && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    Unlocked
                  </span>
                )}
              </div>
              <h3 className="font-bold text-lg mb-1">{ach.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{ach.description}</p>

              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-teal-500 h-2 rounded-full"
                  style={{
                    width: `${(ach.progress / ach.max) * 100}%`,
                  }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {ach.progress} / {ach.max}
              </p>
            </div>
          );
        })}
      </div>

      <div className="p-6 mt-8 rounded-lg bg-green-50 border border-green-200">
        <h3 className="text-lg font-semibold mb-2">Keep Going 🚀</h3>
        <p className="text-gray-700">
          {unlockedCount === 0
            ? "Start your first focus session to unlock achievements!"
            : unlockedCount < achievements.length
            ? `You’ve unlocked ${unlockedCount} achievements! ${
                achievements.length - unlockedCount
              } more to go!`
            : "🎉 You’ve unlocked them all — incredible job!"}
        </p>
      </div>
    </div>
  );
}
