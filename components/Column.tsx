"use client";

import { Column as ColumnType, Task } from "@/types";
import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";
import { useState } from "react";
import { Plus } from "lucide-react";
import AddTaskModal from "./AddTaskModal";

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
}

export default function Column({ column, tasks }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        ref={setNodeRef}
        className={`rounded-xl p-3 w-72 flex-shrink-0 transition-colors ${
          isOver ? "bg-[#4a2a55]" : "bg-[#3a2143]"
        }`}
      >
        <div className="flex justify-between items-center mb-3 px-1">
          <h2 className="text-sm font-semibold text-tender-violet">
            {column.title} <span className="text-tender-violet/60">({tasks.length})</span>
          </h2>
          <button onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4 text-tender-violet hover:text-white" />
          </button>
        </div>
        <div>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>

      {showModal && (
        <AddTaskModal columnId={column.id} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}