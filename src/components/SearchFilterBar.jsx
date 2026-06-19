import { Search, ChevronDown } from "lucide-react";

export default function SearchFilterBar({ search, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="search-filter-bar">
      <div className="search-input-wrap">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-wrap">
        <span className="filter-label">Filter by:</span>
        <div className="select-wrap">
          <select
            className="filter-select"
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
          <ChevronDown size={14} className="select-chevron" />
        </div>
      </div>
    </div>
  );
}
