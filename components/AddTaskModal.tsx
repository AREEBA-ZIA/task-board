"use client";

import { useState } from "react";
import { Priority } from "@/types";
import { useBoardStore } from "@/store/boardStore";
import { X } from "lucide-react";

interface AddTaskModalProps {
  columnId: string;
  onClose: () => void;
}

export default function AddTaskModal({ columnId, onClose }: AddTaskModalProps) {
  const addTask = useBoardStore((state) => state.addTask);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  function handleSubmit() {
    if (!title.trim()) return;
    addTask(columnId, {
      id: `task-${Date.now()}`,
      title,
      description,
      priority,
      columnId,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-[#3a2143] rounded-xl p-5 w-80">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-tender-violet font-semibold">Add Task</h3>
          <button onClick={onClose}>
            <X className="w-4 h-4 text-tender-violet" />
          </button>
        </div>

        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-2 px-3 py-2 rounded bg-bleached-cedar text-tender-violet placeholder-tender-violet/50 outline-none"
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-2 px-3 py-2 rounded bg-bleached-cedar text-tender-violet placeholder-tender-violet/50 outline-none resize-none"
          rows={2}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="w-full mb-3 px-3 py-2 rounded bg-bleached-cedar text-tender-violet outline-none"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-tender-violet text-bleached-cedar font-medium py-2 rounded hover:opacity-90"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}