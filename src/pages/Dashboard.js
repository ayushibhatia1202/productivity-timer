import React, { useState, useEffect } from "react";
import Timer from "../components/Timer";
import ProgressTracker from "../components/ProgressTracker";
import Notes from "../components/Notes";

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("productivitySessions");
    if (saved) setSessions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("productivitySessions", JSON.stringify(sessions));
  }, [sessions]);

  const handleSessionComplete = (duration, mode) => {
    const newSession = { duration, mode, timestamp: Date.now() };
    setSessions([newSession, ...sessions]);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h2 className="text-3xl font-bold">Dashboard</h2>
      <p className="text-gray-600">Your productivity control center</p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Timer onSessionComplete={handleSessionComplete} />
          <ProgressTracker sessions={sessions} />
        </div>
        <Notes />
      </div>

      <div className="p-6 bg-white/60 rounded-lg border mt-8 shadow-sm">
        <h3 className="font-semibold mb-3">💡 Productivity Tips</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Use 25-minute focus sessions with 5-minute breaks.</li>
          <li>• Take longer breaks after 4 sessions.</li>
          <li>• Keep workspace distraction-free.</li>
          <li>• Stay hydrated and stretch.</li>
          <li>• Review your notes regularly.</li>
        </ul>
      </div>
    </div>
  );
}
