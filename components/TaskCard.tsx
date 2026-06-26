"use client";

import { Task } from "@/types";
import { useDraggable } from "@dnd-kit/core";

const priorityColors = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-700",
};

export default function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-tender-violet rounded-lg shadow p-3 mb-2 cursor-grab active:cursor-grabbing transition"
    >
      <p className="text-sm font-medium text-bleached-cedar">{task.title}</p>
      {task.description && (
        <p className="text-xs text-bleached-cedar/70 mt-1">{task.description}</p>
      )}
      <span
        className={`inline-block mt-2 text-xs px-2 py-0.5 rounded ${priorityColors[task.priority]}`}
      >
        {task.priority}
      </span>
    </div>
  );
}