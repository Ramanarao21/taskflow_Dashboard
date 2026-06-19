import { Pencil, Trash2, CheckCircle2 } from "lucide-react";
import { formatRelativeDate } from "../utils/dateUtils";

export default function TaskCard({ task, onEdit, onDelete, onComplete }) {
  const isCompleted = task.status === "Completed";

  return (
    <div className={`task-card ${isCompleted ? "task-card--completed" : ""}`}>
      <div className="task-card-top">
        <span className={`status-badge status-badge--${isCompleted ? "completed" : "pending"}`}>
          {task.status}
        </span>
        <span className="task-updated">Updated {formatRelativeDate(task.updatedAt)}</span>
      </div>

      <h3 className={`task-title ${isCompleted ? "task-title--done" : ""}`}>{task.title}</h3>
      <p className="task-description">{task.description}</p>

      <div className="task-card-divider" />

      <div className="task-card-actions">
        <button
          className="task-action-btn"
          onClick={() => onEdit(task)}
          title="Edit task"
          aria-label="Edit task"
        >
          <Pencil size={15} />
        </button>
        <button
          className="task-action-btn task-action-btn--danger"
          onClick={() => onDelete(task)}
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 size={15} />
        </button>
        <button
          className={`task-action-btn task-action-btn--complete ${isCompleted ? "task-action-btn--done" : ""}`}
          onClick={() => !isCompleted && onComplete(task)}
          disabled={isCompleted}
          title={isCompleted ? "Already completed" : "Mark as complete"}
          aria-label={isCompleted ? "Already completed" : "Mark as complete"}
        >
          <CheckCircle2 size={15} />
        </button>
      </div>
    </div>
  );
}
