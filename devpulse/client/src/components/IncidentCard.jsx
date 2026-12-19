export default function IncidentCard({ incident, onStatusChange, onEdit, onDelete }) {
  const formattedDate = new Date(incident.createdAt).toLocaleString();

  return (
    <article className="incident-card">
      <div className="incident-top">
        <h3 className="incident-title">{incident.title}</h3>
        <div className="incident-meta">
          <span className="badge badge-service">{incident.service}</span>
          <span className={`badge badge-${incident.severity}`}>{incident.severity}</span>
        </div>
      </div>

      <p className="incident-desc">{incident.description}</p>

      <div className="incident-footer">
        <span>
          Reported by <strong>{incident.reporter || 'Anonymous'}</strong> • {formattedDate}
        </span>

        <div className="incident-actions">
          <select
            className="select"
            aria-label={`Status for ${incident.title}`}
            value={incident.status}
            onChange={(e) => onStatusChange(incident._id, e.target.value)}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <button type="button" className="btn btn-secondary" onClick={() => onEdit(incident)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onDelete(incident._id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
