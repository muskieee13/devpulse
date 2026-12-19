import { useState } from 'react';

const EMPTY_FORM = {
  title: '',
  service: '',
  severity: 'Medium',
  status: 'Open',
  reporter: '',
  description: ''
};

export default function IncidentForm({ initialData, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(
    initialData
      ? {
          title: initialData.title || '',
          service: initialData.service || '',
          severity: initialData.severity || 'Medium',
          status: initialData.status || 'Open',
          reporter: initialData.reporter || '',
          description: initialData.description || ''
        }
      : EMPTY_FORM
  );
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setValidationError('Title must be at least 3 characters.');
      return;
    }
    if (!form.service.trim()) {
      setValidationError('Affected service is required.');
      return;
    }
    if (form.description.trim().length < 10) {
      setValidationError('Description must be at least 10 characters.');
      return;
    }

    setValidationError('');
    onSubmit(form);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{initialData ? 'Edit Incident' : 'Report New Incident'}</h2>

        {validationError && <div className="alert-error">{validationError}</div>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              className="input"
              placeholder="e.g., Auth token refresh returns 500"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="service">Service / Module *</label>
              <input
                id="service"
                className="input"
                placeholder="e.g., auth-service"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="reporter">Reporter</label>
              <input
                id="reporter"
                className="input"
                placeholder="e.g., Muskan"
                value={form.reporter}
                onChange={(e) => setForm({ ...form, reporter: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="severity">Severity</label>
              <select
                id="severity"
                className="select"
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value })}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                className="select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              className="textarea"
              rows={4}
              placeholder="Steps to reproduce, impact, or error logs..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : initialData ? 'Save Changes' : 'Create Incident'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
