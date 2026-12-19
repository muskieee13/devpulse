const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Shared fetch helper that parses JSON and throws a readable Error on failure.
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detailText = Array.isArray(payload.details) ? `: ${payload.details.join(', ')}` : '';
    throw new Error(`${payload.message || 'Request failed'}${detailText}`);
  }

  return payload;
}

export const incidentApi = {
  list: ({ status, severity, search } = {}) => {
    const params = new URLSearchParams();
    if (status) params.set('status', status);
    if (severity) params.set('severity', severity);
    if (search) params.set('search', search);
    const query = params.toString();
    return request(`/incidents${query ? `?${query}` : ''}`);
  },
  create: (data) =>
    request('/incidents', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  update: (id, data) =>
    request(`/incidents/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),
  remove: (id) =>
    request(`/incidents/${id}`, {
      method: 'DELETE'
    })
};
