import Header from "../components/Header";
import StatsCards from "../components/StatsCards";
import SearchFilterBar from "../components/SearchFilterBar";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import DeleteModal from "../components/DeleteModal";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";

import { useTasks } from "../hooks/useTasks";
import { useTaskModal } from "../hooks/useTaskModal";

export default function Dashboard({ token, user, onLogout }) {
  const {
    tasks, pagination, stats, loading,
    search, filter, page, isFiltered,
    setPage,
    handleSearchChange, handleFilterChange,
    handleCreate, handleDelete, handleUpdate, handleComplete,
  } = useTasks(token);

  const {
    taskModalOpen, editingTask, deletingTask,
    setDeletingTask, openCreate, openEdit, closeTaskModal,
  } = useTaskModal();

  async function onSubmit(form) {
    if (editingTask) {
      await handleUpdate(form, editingTask._id, closeTaskModal);
    } else {
      await handleCreate(form, closeTaskModal);
    }
  }

  async function onDeleteConfirm(id) {
    const ok = await handleDelete(id);
    if (ok) setDeletingTask(null);
  }

  return (
    <>
      <Header onNewTask={openCreate} user={user} onLogout={onLogout} />

      <main className="dashboard-main">
        <StatsCards stats={stats} />

        <SearchFilterBar
          search={search}
          onSearchChange={handleSearchChange}
          filter={filter}
          onFilterChange={handleFilterChange}
        />

        {loading ? (
          <div className="tasks-loading">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="task-skeleton" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState onNewTask={openCreate} isFiltered={isFiltered} />
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEdit}
                onDelete={setDeletingTask}
                onComplete={handleComplete}
              />
            ))}
            {!isFiltered && (
              <div
                className="task-card task-card--add"
                onClick={openCreate}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && openCreate()}
              >
                <div className="task-card-add-inner">
                  <div className="task-add-icon">＋</div>
                  <p className="task-add-title">Create New Task</p>
                  <p className="task-add-sub">Focus on what matters most.</p>
                </div>
              </div>
            )}
          </div>
        )}

        {pagination && !loading && (
          <Pagination pagination={pagination} onPageChange={setPage} />
        )}
      </main>

      <TaskModal
        isOpen={taskModalOpen}
        task={editingTask}
        onClose={closeTaskModal}
        onSubmit={onSubmit}
      />

      <DeleteModal
        task={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={onDeleteConfirm}
      />
    </>
  );
}
