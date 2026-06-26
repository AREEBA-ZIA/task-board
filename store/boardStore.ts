import { create } from "zustand";
import { BoardState, Task } from "@/types";

interface BoardStore extends BoardState {
  addTask: (columnId: string, task: Task) => void;
  moveTask: (taskId: string, fromColumnId: string, toColumnId: string) => void;
}

export const useBoardStore = create<BoardStore>((set) => ({
  tasks: {
    "task-1": { id: "task-1", title: "Design login page", priority: "high", columnId: "col-1" },
    "task-2": { id: "task-2", title: "Setup database", priority: "medium", columnId: "col-1" },
    "task-3": { id: "task-3", title: "Build API routes", priority: "high", columnId: "col-2" },
    "task-4": { id: "task-4", title: "Write tests", priority: "low", columnId: "col-3" },
  },
  columns: {
    "col-1": { id: "col-1", title: "To Do", taskIds: ["task-1", "task-2"] },
    "col-2": { id: "col-2", title: "In Progress", taskIds: ["task-3"] },
    "col-3": { id: "col-3", title: "Done", taskIds: ["task-4"] },
  },
  columnOrder: ["col-1", "col-2", "col-3"],

  addTask: (columnId, task) =>
    set((state) => ({
      tasks: { ...state.tasks, [task.id]: task },
      columns: {
        ...state.columns,
        [columnId]: {
          ...state.columns[columnId],
          taskIds: [...state.columns[columnId].taskIds, task.id],
        },
      },
    })),

  moveTask: (taskId, fromColumnId, toColumnId) =>
    set((state) => ({
      tasks: { ...state.tasks, [taskId]: { ...state.tasks[taskId], columnId: toColumnId } },
      columns: {
        ...state.columns,
        [fromColumnId]: {
          ...state.columns[fromColumnId],
          taskIds: state.columns[fromColumnId].taskIds.filter((id) => id !== taskId),
        },
        [toColumnId]: {
          ...state.columns[toColumnId],
          taskIds: [...state.columns[toColumnId].taskIds, taskId],
        },
      },
    })),
}));