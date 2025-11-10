import React, { useState, useEffect } from "react";
import { Settings as SettingsIcon, Trash2, Download, Upload } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    focusDuration: 25,
    breakDuration: 5,
    longBreakDuration: 15,
    dailyGoal: 120,
    weeklyGoal: 600,
    soundEnabled: true,
    notificationsEnabled: true,
  });

  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  const saveSettings = () => {
    localStorage.setItem("appSettings", JSON.stringify(settings));
    alert("✅ Settings saved successfully!");
  };

  const exportData = () => {
    const data = {
      sessions: localStorage.getItem("productivitySessions"),
      notes: localStorage.getItem("productivityNotes"),
      tasks: localStorage.getItem("studyTasks"),
      resources: localStorage.getItem("studyResources"),
      settings: localStorage.getItem("appSettings"),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `studyflow-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    alert("✅ Data exported successfully!");
  };

  const importData = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.sessions) localStorage.setItem("productivitySessions", data.sessions);
        if (data.notes) localStorage.setItem("productivityNotes", data.notes);
        if (data.tasks) localStorage.setItem("studyTasks", data.tasks);
        if (data.resources) localStorage.setItem("studyResources", data.resources);
        if (data.settings) localStorage.setItem("appSettings", data.settings);
        alert("✅ Data imported successfully! Refresh the page.");
      } catch {
        alert("❌ Failed to import data. Invalid file format.");
      }
    };
    reader.readAsText(file);
  };

  const clearAllData = () => {
    if (window.confirm("Are you sure you want to clear all data? This cannot be undone!")) {
      localStorage.clear();
      alert("🗑️ All data cleared! Refresh the page.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">Settings</h2>
        <p className="text-gray-500">Customize your Productivity Timer experience</p>
      </div>

      {/* Timer Settings */}
      <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <SettingsIcon className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-semibold">Timer Settings</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Focus Duration (min)</label>
            <input
              type="number"
              value={settings.focusDuration}
              onChange={(e) => setSettings({ ...settings, focusDuration: +e.target.value })}
              min="1"
              max="120"
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Short Break (min)</label>
            <input
              type="number"
              value={settings.breakDuration}
              onChange={(e) => setSettings({ ...settings, breakDuration: +e.target.value })}
              min="1"
              max="30"
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Long Break (min)</label>
            <input
              type="number"
              value={settings.longBreakDuration}
              onChange={(e) => setSettings({ ...settings, longBreakDuration: +e.target.value })}
              min="1"
              max="60"
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
        <h3 className="text-xl font-semibold mb-4">Goals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Daily Goal (min)</label>
            <input
              type="number"
              value={settings.dailyGoal}
              onChange={(e) => setSettings({ ...settings, dailyGoal: +e.target.value })}
              min="1"
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-1">Weekly Goal (min)</label>
            <input
              type="number"
              value={settings.weeklyGoal}
              onChange={(e) => setSettings({ ...settings, weeklyGoal: +e.target.value })}
              min="1"
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
        <h3 className="text-xl font-semibold mb-4">Notifications & Sound</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Sound Effects</p>
              <p className="text-sm text-gray-500">Play sound when timer completes</p>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) =>
                setSettings({ ...settings, soundEnabled: e.target.checked })
              }
              className="w-5 h-5 accent-primary"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Browser Notifications</p>
              <p className="text-sm text-gray-500">Get notified when sessions end</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notificationsEnabled}
              onChange={(e) =>
                setSettings({ ...settings, notificationsEnabled: e.target.checked })
              }
              className="w-5 h-5 accent-primary"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={saveSettings}
        className="w-full py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition"
      >
        Save Settings
      </button>

      {/* Data Management */}
      <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
        <h3 className="text-xl font-semibold mb-4">Data Management</h3>

        <div className="space-y-3">
          <button
            onClick={exportData}
            className="w-full py-2 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50"
          >
            <Download className="h-4 w-4" /> Export All Data
          </button>

          <div>
            <input
              type="file"
              accept=".json"
              onChange={importData}
              className="hidden"
              id="import-file"
            />
            <button
              onClick={() => document.getElementById("import-file").click()}
              className="w-full py-2 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50"
            >
              <Upload className="h-4 w-4" /> Import Data
            </button>
          </div>

          <button
            onClick={clearAllData}
            className="w-full py-2 border border-red-500 text-red-600 rounded-lg flex items-center justify-center gap-2 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" /> Clear All Data
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          Export your data to create a backup. You can import it later to restore your progress.
        </p>
      </div>
    </div>
  );
}
