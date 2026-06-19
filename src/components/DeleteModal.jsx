import { AlertTriangle, X } from "lucide-react";

export default function DeleteModal({ task, onClose, onConfirm }) {
  if (!task) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="delete-title">
      <div className="modal modal--sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="delete-title" className="modal-title">Delete Task</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body delete-body">
          <div className="delete-icon-wrap">
            <AlertTriangle size={28} color="#EF4444" />
          </div>
          <p className="delete-message">
            Are you sure you want to delete <strong>"{task.title}"</strong>? This action cannot be undone.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-danger" onClick={() => onConfirm(task._id)}>Delete Task</button>
        </div>
      </div>
    </div>
  );
}
