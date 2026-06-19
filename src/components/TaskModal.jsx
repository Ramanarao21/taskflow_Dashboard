import { useState, useEffect } from "react";
import { X, AlertCircle, ChevronDown } from "lucide-react";

const EMPTY_FORM = { title: "", description: "", status: "Pending" };

export default function TaskModal({ isOpen, task, onClose, onSubmit }) {
  const isEdit = Boolean(task);
  const [form, setForm] = useState(EMPTY_FORM);
  const [titleError, setTitleError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setForm(task ? { title: task.title, description: task.description, status: task.status } : EMPTY_FORM);
      setTitleError("");
    }
  }, [isOpen, task]);

  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "title" && titleError) setTitleError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setTitleError("Task title is required");
      return;
    }
    onSubmit(form);
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {isEdit ? "Edit Task" : "Create New Task"}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">Task Title</label>
            <input
              id="task-title"
              name="title"
              type="text"
              className={`form-input ${titleError ? "form-input--error" : ""}`}
              placeholder="e.g., Update Design System"
              value={form.title}
              onChange={handleChange}
              autoFocus
            />
            {titleError && (
              <span className="form-error">
                <AlertCircle size={13} /> {titleError}
              </span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-description">Task Description</label>
            <textarea
              id="task-description"
              name="description"
              className="form-textarea"
              placeholder="Describe the objectives and requirements..."
              value={form.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-status">Status</label>
            <div className="select-wrap">
              <select
                id="task-status"
                name="status"
                className="form-select"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
              <ChevronDown size={14} className="select-chevron" />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">
              {isEdit ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
