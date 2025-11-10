import React, { useState, useEffect } from "react";
import { Calendar as CalendarIcon, Plus, Trash2, CheckCircle2, Clock, BookOpen } from "lucide-react";

export default function StudyPlanner() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    subject: "Math",
    dueDate: "",
    priority: "medium",
    estimatedTime: 25,
  });
  const [isAdding, setIsAdding] = useState(false);

  const subjects = ["Math", "Science", "English", "History", "Other"];
  const priorities = ["low", "medium", "high"];

  useEffect(() => {
    const savedTasks = localStorage.getItem("studyTasks");
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  }, []);

  useEffect(() => {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.title.trim() || !newTask.dueDate) {
      alert("⚠️ Please fill in task title and due date");
      return;
    }

    const task = {
      id: Date.now().toString(),
      title: newTask.title,
      subject: newTask.subject,
      dueDate: newTask.dueDate,
      priority: newTask.priority,
      completed: false,
      estimatedTime: newTask.estimatedTime,
    };

    setTasks([task, ...tasks]);
    setNewTask({
      title: "",
      subject: "Math",
      dueDate: "",
      priority: "medium",
      estimatedTime: 25,
    });
    setIsAdding(false);
    alert("✅ Task added!");
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    alert("🗑️ Task deleted!");
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-600";
      case "medium":
        return "bg-yellow-100 text-yellow-600";
      case "low":
        return "bg-green-100 text-green-600";
      default:
        return "";
    }
  };

  const upcomingTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" /> Study Planner
        </h2>
        <p className="text-gray-500">Organize your study schedule and tasks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Add Task Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Tasks</h3>
              </div>
              <button
                onClick={() => setIsAdding(!isAdding)}
                className="flex items-center gap-2 bg-primary text-white px-3 py-2 rounded-lg hover:bg-primary/90 transition"
              >
                <Plus className="h-4 w-4" />
                Add Task
              </button>
            </div>

            {/* Add Task Form */}
            {isAdding && (
              <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200">
                <input
                  type="text"
                  placeholder="Task title"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full p-2 border rounded-lg mb-3"
                />

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Subject</label>
                    <select
                      value={newTask.subject}
                      onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                      className="w-full border rounded-lg p-2"
                    >
                      {subjects.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Due Date</label>
                    <input
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                      className="w-full border rounded-lg p-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Priority</label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                      className="w-full border rounded-lg p-2"
                    >
                      {priorities.map((p) => (
                        <option key={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Est. Time (min)</label>
                    <input
                      type="number"
                      value={newTask.estimatedTime}
                      onChange={(e) =>
                        setNewTask({ ...newTask, estimatedTime: parseInt(e.target.value) || 25 })
                      }
                      min="5"
                      step="5"
                      className="w-full border rounded-lg p-2"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={addTask}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition"
                  >
                    Save Task
                  </button>
                  <button
                    onClick={() => setIsAdding(false)}
                    className="border px-4 py-2 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Upcoming Tasks */}
            <div className="space-y-3 mb-6">
              <h4 className="font-medium text-sm text-gray-500">
                Upcoming ({upcomingTasks.length})
              </h4>
              {upcomingTasks.length === 0 ? (
                <p className="text-center py-6 text-gray-400">No upcoming tasks. Add one!</p>
              ) : (
                upcomingTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 border rounded-lg bg-white hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleComplete(task.id)}
                        className="mt-1 text-gray-400 hover:text-green-500 transition"
                      >
                        <CheckCircle2 className="h-5 w-5" />
                      </button>

                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-semibold">{task.title}</h4>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="text-red-500 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-1">
                          <span className="px-2 py-1 bg-gray-100 rounded text-sm">
                            {task.subject}
                          </span>
                          <span
                            className={`px-2 py-1 rounded text-sm ${getPriorityColor(
                              task.priority
                            )}`}
                          >
                            {task.priority}
                          </span>
                          <span className="px-2 py-1 border rounded text-sm flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {task.estimatedTime}m
                          </span>
                        </div>

                        <p className="text-sm text-gray-500">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Completed Tasks */}
            {completedTasks.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-sm text-gray-500">
                  Completed ({completedTasks.length})
                </h4>
                {completedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 border rounded-lg bg-gray-50 opacity-70"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      <h4 className="font-semibold line-through">{task.title}</h4>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{task.subject}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar (Summary) */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-semibold mb-4">Summary</h3>
            <div className="space-y-4">
              <div>
                <p className="text-2xl font-bold text-primary">{upcomingTasks.length}</p>
                <p className="text-sm text-gray-500">Pending tasks</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">{completedTasks.length}</p>
                <p className="text-sm text-gray-500">Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-teal-500">
                  {upcomingTasks.reduce((acc, t) => acc + t.estimatedTime, 0)}m
                </p>
                <p className="text-sm text-gray-500">Total study time needed</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-r from-primary to-accent text-white shadow-md">
            <h4 className="font-semibold mb-2">💡 Pro Tip</h4>
            <p className="text-sm">
              Break large tasks into smaller 25-minute sessions. Use the timer on the Dashboard to
              work through your tasks!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
