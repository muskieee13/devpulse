import { useCallback, useEffect, useState } from 'react';
import { incidentApi } from './services/api';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import IncidentForm from './components/IncidentForm';
import IncidentCard from './components/IncidentCard';

const DEFAULT_STATS = { total: 0, open: 0, inProgress: 0, criticalActive: 0 };

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [filters, setFilters] = useState({ search: '', status: '', severity: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIncident, setEditingIncident] = useState(null);

  const loadIncidents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await incidentApi.list(filters);
      setIncidents(res.data || []);
      setStats(res.stats || DEFAULT_STATS);
    } catch (err) {
      setError(err.message || 'Failed to load incidents.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadIncidents, 200);
    return () => clearTimeout(timer);
  }, [loadIncidents]);

  const handleSave = async (formData) => {
    try {
      setSaving(true);
      setError('');
      if (editingIncident) {
        await incidentApi.update(editingIncident._id, formData);
      } else {
        await incidentApi.create(formData);
      }
      setModalOpen(false);
      setEditingIncident(null);
      await loadIncidents();
    } catch (err) {
      setError(err.message || 'Failed to save incident.');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      setError('');
      await incidentApi.update(id, { status });
      await loadIncidents();
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this incident permanently?')) return;
    try {
      setError('');
      await incidentApi.remove(id);
      await loadIncidents();
    } catch (err) {
      setError(err.message || 'Failed to delete incident.');
    }
  };

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>DevPulse</h1>
          <p>Lightweight Bug & Incident Tracker for Engineering Teams</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setEditingIncident(null);
            setModalOpen(true);
          }}
        >
          + Report Incident
        </button>
      </header>

      <StatsBar stats={stats} />
      <FilterBar filters={filters} onChange={setFilters} />

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading incidents...</div>
      ) : incidents.length === 0 ? (
        <div className="empty-state">
          No incidents found. Click <strong>+ Report Incident</strong> to log one.
        </div>
      ) : (
        <section className="incident-list" aria-label="Incident list">
          {incidents.map((incident) => (
            <IncidentCard
              key={incident._id}
              incident={incident}
              onStatusChange={handleStatusChange}
              onEdit={(item) => {
                setEditingIncident(item);
                setModalOpen(true);
              }}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}

      {modalOpen && (
        <IncidentForm
          initialData={editingIncident}
          saving={saving}
          onSubmit={handleSave}
          onCancel={() => {
            setModalOpen(false);
            setEditingIncident(null);
          }}
        />
      )}
    </main>
  );
}
