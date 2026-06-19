import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import {
  getTasksApi,
  createTaskApi,
  deleteTaskApi,
  updateTaskApi,
  completeTaskApi,
  getStatsApi,
} from "../services/taskService";

const LIMIT = 9;

export function useTasks(token) {
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [refreshVersion, setRefreshVersion] = useState(0);

  const debounceTimer = useRef(null);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  function refresh() {
    setRefreshVersion((v) => v + 1);
  }

  function handleSearchChange(value) {
    setSearch(value);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 400);
  }

  function handleFilterChange(value) {
    setFilter(value);
    setPage(1);
  }

  //get tasks

  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      try {
        const result = await getTasksApi(token, {
          page,
          limit: LIMIT,
          status: filter !== "All" ? filter : undefined,
          search: debouncedSearch || undefined,
        });

        if (!result.ok) {
          toast.error(result.error);
          return;
        }

        setTasks(result.tasks);
        setPagination(result.pagination);

        if (result.pagination.totalPages > 0 && page > result.pagination.totalPages) {
          setPage(result.pagination.totalPages);
        }
      } catch {
        toast.error("Unable to connect to server.");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, [token, page, filter, debouncedSearch, refreshVersion]);

  // fetch stats
  useEffect(() => {
    async function fetchStats() {
      try {
        const result = await getStatsApi(token);
        if (result.ok) setStats(result.stats);
      } catch {
      }
    }
    fetchStats();
  }, [token, refreshVersion]);

  // create
  async function handleCreate(form, onSuccess) {
    const result = await createTaskApi(token, {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
    });

    if (!result.ok) { toast.error(result.error); return; }

    toast.success("Task created successfully!");
    setPage(1);
    setFilter("All");
    setSearch("");
    setDebouncedSearch("");
    refresh();
    onSuccess?.();
  }

  // delete
  async function handleDelete(id) {
    const result = await deleteTaskApi(token, id);

    if (!result.ok) { toast.error(result.error); return; }

    toast.success("Task deleted.");
    if (tasks.length === 1 && page > 1) setPage((p) => p - 1);
    refresh();
    return true;
  }

  // update
  async function handleUpdate(form, taskId, onSuccess) {
    const result = await updateTaskApi(token, taskId, {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
    });

    if (!result.ok) { toast.error(result.error); return; }

    setTasks((prev) => prev.map((t) => (t._id === taskId ? result.task : t)));
    toast.success("Task updated successfully!");
    refresh();
    onSuccess?.();
  }

  // completed
  async function handleComplete(task) {
    const result = await completeTaskApi(token, task._id);

    if (!result.ok) { toast.error(result.error); return; }

    setTasks((prev) =>
      prev.map((t) => (t._id === task._id ? { ...t, status: "Completed" } : t))
    );
    toast.success("Task marked as completed!");
    refresh();
  }

  const isFiltered = search !== "" || filter !== "All";

  return {
    tasks,
    pagination,
    stats,
    loading,
    search,
    filter,
    page,
    isFiltered,
    setPage,
    handleSearchChange,
    handleFilterChange,
    handleCreate,
    handleDelete,
    handleUpdate,
    handleComplete,
  };
}
