import React, { useState, useEffect } from "react";
import { Plus, Trash2, BookOpen } from "lucide-react";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newNote, setNewNote] = useState({ title: "", content: "" });

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const add = () => {
    if (!newNote.title || !newNote.content) return alert("Please fill both!");
    const note = { ...newNote, id: Date.now() };
    setNotes([note, ...notes]);
    setNewNote({ title: "", content: "" });
    setShowAdd(false);
  };

  const del = (id) => setNotes(notes.filter((n) => n.id !== id));

  return (
    <div className="p-6 rounded-xl border shadow-sm bg-white/80">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-teal-600" /> My Notes
        </h2>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-teal-600 text-white px-3 py-1 rounded flex items-center gap-1"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>

      {showAdd && (
        <div className="mb-4 space-y-2">
          <input
            value={newNote.title}
            onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
            placeholder="Title"
            className="w-full border rounded p-2"
          />
          <textarea
            value={newNote.content}
            onChange={(e) =>
              setNewNote({ ...newNote, content: e.target.value })
            }
            placeholder="Write your note..."
            className="w-full border rounded p-2 h-24"
          ></textarea>
          <button
            onClick={add}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Save
          </button>
        </div>
      )}

      {notes.length === 0 ? (
        <p className="text-gray-500 text-center py-6">No notes yet.</p>
      ) : (
        <div className="space-y-3 max-h-[300px] overflow-y-auto">
          {notes.map((n) => (
            <div
              key={n.id}
              className="p-3 border rounded-md flex justify-between items-start"
            >
              <div>
                <h3 className="font-semibold">{n.title}</h3>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">
                  {n.content}
                </p>
              </div>
              <button
                onClick={() => del(n.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
