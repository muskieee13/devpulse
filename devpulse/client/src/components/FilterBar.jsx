export default function FilterBar({ filters, onChange }) {
  const hasFilters = Boolean(filters.search || filters.status || filters.severity);

  return (
    <section className="filter-bar" aria-label="Filter incidents">
      <input
        type="search"
        className="input filter-search"
        placeholder="Search by title, service, or description..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />

      <select
        className="select"
        aria-label="Filter by status"
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
      >
        <option value="">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <select
        className="select"
        aria-label="Filter by severity"
        value={filters.severity}
        onChange={(e) => onChange({ ...filters, severity: e.target.value })}
      >
        <option value="">All Severities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </select>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => onChange({ search: '', status: '', severity: '' })}
        disabled={!hasFilters}
      >
        Clear Filters
      </button>
    </section>
  );
}
