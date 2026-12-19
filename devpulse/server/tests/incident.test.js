import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../app.js';
import Incident from '../models/Incident.js';

const requestApp = async (app, path, method = 'GET') => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}${path}`, { method });
    const body = await res.json();
    return { status: res.status, body };
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
};

describe('DevPulse API & Schema Tests', () => {
  it('GET /api/health returns 200 ok', async () => {
    const app = createApp();
    const { status, body } = await requestApp(app, '/api/health');

    assert.equal(status, 200);
    assert.equal(body.success, true);
    assert.equal(body.service, 'devpulse-api');
  });

  it('returns 404 JSON for unknown routes', async () => {
    const app = createApp();
    const { status, body } = await requestApp(app, '/api/does-not-exist');

    assert.equal(status, 404);
    assert.equal(body.success, false);
    assert.match(body.message, /Route not found/);
  });

  it('validates a proper Incident document', () => {
    const incident = new Incident({
      title: 'Database timeout on login',
      description: 'Auth service times out after 5s when querying user table.',
      service: 'auth-service',
      severity: 'High',
      status: 'Open',
      reporter: 'Muskan'
    });

    const err = incident.validateSync();
    assert.equal(err, undefined);
  });

  it('rejects invalid severity and short description', () => {
    const incident = new Incident({
      title: 'Bug',
      description: 'Too short',
      service: 'api',
      severity: 'Urgent'
    });

    const err = incident.validateSync();
    assert.ok(err);
    assert.ok(err.errors.description);
    assert.ok(err.errors.severity);
  });

  it('returns 400 for an invalid MongoDB incident ID', async () => {
    const app = createApp();
    const { status, body } = await requestApp(app, '/api/incidents/not-a-valid-id');

    assert.equal(status, 400);
    assert.equal(body.success, false);
    assert.equal(body.message, 'Invalid _id: not-a-valid-id');
  });
});
