import { useState } from "react";

export function useTaskModal() {
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  function openCreate() {
    setEditingTask(null);
    setTaskModalOpen(true);
  }

  function openEdit(task) {
    setEditingTask(task);
    setTaskModalOpen(true);
  }

  function closeTaskModal() {
    setTaskModalOpen(false);
    setEditingTask(null);
  }

  return {
    taskModalOpen,
    editingTask,
    deletingTask,
    setDeletingTask,
    openCreate,
    openEdit,
    closeTaskModal,
  };
}
