import React, { useState, useEffect } from "react";
import { Plus, ExternalLink, Trash2, BookOpen } from "lucide-react";

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newRes, setNewRes] = useState({ title: "", url: "" });

  useEffect(() => {
    const saved = localStorage.getItem("studyResources");
    if (saved) setResources(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("studyResources", JSON.stringify(resources));
  }, [resources]);

  const add = () => {
    if (!newRes.title || !newRes.url) return alert("Fill all fields!");
    const item = { ...newRes, id: Date.now() };
    setResources([item, ...resources]);
    setNewRes({ title: "", url: "" });
    setShowAdd(false);
  };

  const del = (id) => setResources(resources.filter((r) => r.id !== id));

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">Resources</h2>
      <p className="text-gray-600 mb-4">Save study materials & links</p>

      <div className="p-6 rounded-xl border bg-white/80 shadow-sm">
        <div className="flex justify-between mb-3">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-teal-600" /> My Resources
          </h3>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="bg-teal-600 text-white px-3 py-1 rounded flex items-center gap-1"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>

        {showAdd && (
          <div className="space-y-2 mb-4">
            <input
              placeholder="Title"
              value={newRes.title}
              onChange={(e) => setNewRes({ ...newRes, title: e.target.value })}
              className="w-full border rounded p-2"
            />
            <input
              placeholder="URL"
              value={newRes.url}
              onChange={(e) => setNewRes({ ...newRes, url: e.target.value })}
              className="w-full border rounded p-2"
            />
            <button
              onClick={add}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
          </div>
        )}

        {resources.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No resources yet.</p>
        ) : (
          <div className="space-y-3">
            {resources.map((r) => (
              <div
                key={r.id}
                className="p-3 border rounded flex justify-between items-center"
              >
                <div>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="h-4 w-4" /> {r.title}
                  </a>
                  <p className="text-xs text-gray-500">{r.url}</p>
                </div>
                <button
                  onClick={() => del(r.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
