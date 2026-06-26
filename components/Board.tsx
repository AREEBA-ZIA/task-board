"use client";

import { useBoardStore } from "@/store/boardStore";
import Column from "./Column";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import TaskCard from "./TaskCard";

export default function Board() {
  const { columns, columnOrder, tasks, moveTask } = useBoardStore();
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveTaskId(event.active.id as string);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTaskId(null);

    if (!over) return;

    const taskId = active.id as string;
    const fromColumnId = tasks[taskId].columnId;
    const toColumnId = over.id as string;

    if (fromColumnId !== toColumnId) {
      moveTask(taskId, fromColumnId, toColumnId);
    }
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 p-6 overflow-x-auto min-h-screen bg-bleached-cedar">
        {columnOrder.map((columnId) => {
          const column = columns[columnId];
          const columnTasks = column.taskIds.map((taskId) => tasks[taskId]);
          return <Column key={column.id} column={column} tasks={columnTasks} />;
        })}
      </div>
      <DragOverlay>
        {activeTaskId ? <TaskCard task={tasks[activeTaskId]} /> : null}
      </DragOverlay>
    </DndContext>
  );
}