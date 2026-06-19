import { PlusCircle } from "lucide-react";

export default function EmptyState({ onNewTask, isFiltered }) {
  return (
    <div className="empty-state" onClick={!isFiltered ? onNewTask : undefined}
      style={{ cursor: isFiltered ? "default" : "pointer" }}>
      {!isFiltered && (
        <img src="/no-task.png" alt="No tasks" className="empty-state-img" />
      )}
      <div className="empty-state-text">
        <PlusCircle size={32} className="empty-state-icon" />
        <p className="empty-state-title">
          {isFiltered ? "No tasks match your search" : "Create New Task"}
        </p>
        <p className="empty-state-sub">
          {isFiltered ? "Try a different search or filter." : "Focus on what matters most."}
        </p>
      </div>
    </div>
  );
}
