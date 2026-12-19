export default function StatsBar({ stats }) {
  return (
    <section className="stats-grid" aria-label="Incident summary">
      <div className="stat-card">
        <div className="stat-label">Total Incidents</div>
        <div className="stat-value">{stats.total}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Open</div>
        <div className="stat-value">{stats.open}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">In Progress</div>
        <div className="stat-value">{stats.inProgress}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Critical (Active)</div>
        <div className="stat-value critical">{stats.criticalActive}</div>
      </div>
    </section>
  );
}
