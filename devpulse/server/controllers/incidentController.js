import Incident, { SEVERITY_LEVELS, STATUS_VALUES } from '../models/Incident.js';

/**
 * GET /api/incidents
 * Supports filtering by status, severity, and keyword search (title/service/description).
 * Also returns summary counts for dashboard cards.
 */
export const getIncidents = async (req, res, next) => {
  try {
    const { status, severity, search } = req.query;
    const filter = {};

    if (status && STATUS_VALUES.includes(status)) {
      filter.status = status;
    }

    if (severity && SEVERITY_LEVELS.includes(severity)) {
      filter.severity = severity;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { service: regex }];
    }

    const [incidents, totalCount, openCount, inProgressCount, criticalOpenCount] =
      await Promise.all([
        Incident.find(filter).sort({ createdAt: -1 }),
        Incident.countDocuments(),
        Incident.countDocuments({ status: 'Open' }),
        Incident.countDocuments({ status: 'In Progress' }),
        Incident.countDocuments({ severity: 'Critical', status: { $ne: 'Resolved' } })
      ]);

    res.json({
      success: true,
      data: incidents,
      stats: {
        total: totalCount,
        open: openCount,
        inProgress: inProgressCount,
        criticalActive: criticalOpenCount
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/incidents/:id
 */
export const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      const error = new Error('Incident not found');
      error.statusCode = 404;
      return next(error);
    }

    res.json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/incidents
 */
export const createIncident = async (req, res, next) => {
  try {
    const { title, description, service, severity, status, reporter } = req.body;

    const incident = await Incident.create({
      title,
      description,
      service,
      severity,
      status,
      reporter: reporter?.trim() || 'Anonymous'
    });

    res.status(201).json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/incidents/:id
 */
export const updateIncident = async (req, res, next) => {
  try {
    const allowedFields = ['title', 'description', 'service', 'severity', 'status', 'reporter'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const incident = await Incident.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!incident) {
      const error = new Error('Incident not found');
      error.statusCode = 404;
      return next(error);
    }

    res.json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/incidents/:id
 */
export const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) {
      const error = new Error('Incident not found');
      error.statusCode = 404;
      return next(error);
    }

    res.json({ success: true, message: 'Incident deleted successfully' });
  } catch (error) {
    next(error);
  }
};
