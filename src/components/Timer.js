import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Coffee, Brain } from "lucide-react";

export default function Timer({ onSessionComplete }) {
  const [mode, setMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const focusTime = 25 * 60;
  const breakTime = 5 * 60;

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            onSessionComplete(mode === "focus" ? focusTime : breakTime, mode);
            new Audio(
              "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
            ).play();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, onSessionComplete]);

  const toggle = () => setIsRunning(!isRunning);
  const reset = () => {
    setIsRunning(false);
    setTimeLeft(mode === "focus" ? focusTime : breakTime);
  };

  const switchMode = (m) => {
    setMode(m);
    setTimeLeft(m === "focus" ? focusTime : breakTime);
    setIsRunning(false);
  };

  const format = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="p-6 rounded-xl border shadow-sm bg-white/80 text-center">
      <div className="flex justify-center gap-3 mb-4">
        <button
          onClick={() => switchMode("focus")}
          className={`px-4 py-2 rounded ${
            mode === "focus"
              ? "bg-teal-600 text-white"
              : "border border-gray-300 text-gray-600"
          } flex items-center gap-2`}
        >
          <Brain className="h-4 w-4" /> Focus
        </button>
        <button
          onClick={() => switchMode("break")}
          className={`px-4 py-2 rounded ${
            mode === "break"
              ? "bg-blue-600 text-white"
              : "border border-gray-300 text-gray-600"
          } flex items-center gap-2`}
        >
          <Coffee className="h-4 w-4" /> Break
        </button>
      </div>

      <h1
        className={`text-6xl font-bold mb-2 ${
          mode === "focus" ? "text-teal-600" : "text-blue-600"
        }`}
      >
        {format(timeLeft)}
      </h1>
      <p className="text-gray-500 mb-6">
        {mode === "focus"
          ? "Time to focus and be productive!"
          : "Take a well-deserved break!"}
      </p>

      <div className="flex justify-center gap-3">
        <button
          onClick={toggle}
          className="bg-green-500 text-white px-5 py-2 rounded flex items-center gap-2"
        >
          {isRunning ? (
            <>
              <Pause className="h-5 w-5" /> Pause
            </>
          ) : (
            <>
              <Play className="h-5 w-5" /> Start
            </>
          )}
        </button>
        <button
          onClick={reset}
          className="border border-gray-400 px-5 py-2 rounded flex items-center gap-2"
        >
          <RotateCcw className="h-5 w-5" /> Reset
        </button>
      </div>
    </div>
  );
}
